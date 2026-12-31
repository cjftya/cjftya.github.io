import { type Mesh, type Scene, Vector3 } from 'three';
import type { Galaxy, Project } from '../data/Project';
import { PlanetBuilder } from '../planets/PlanetBuilder';
import { CosmicGarden } from './CosmicGarden';
import { Orbit } from './Orbit';
import type { Planet } from './Planet';
import { Sun } from './Sun';

export interface PlanetLabelAnchor {
  id: string;
  galaxyId: string;
  radius: number;
  position: Vector3;
}

export class SolarSystem {
  private readonly sun = new Sun();
  private readonly planets: Planet[] = [];
  private readonly orbits: Orbit[] = [];
  private projects: readonly Project[] = [];
  private readonly activeSelectableMeshes: Mesh[] = [];
  private readonly labelAnchors: PlanetLabelAnchor[] = [];
  private readonly activeLabelAnchors: PlanetLabelAnchor[] = [];
  private readonly projectByMesh = new Map<Mesh, Project>();
  private readonly planetByProjectId = new Map<string, Planet>();
  private readonly orbitByProjectId = new Map<string, Orbit>();
  private readonly cosmicGardenByGalaxyId = new Map<string, CosmicGarden>();
  private activeGalaxyId: string | null = null;
  private selectedProjectId: string | null = null;
  private hoveredProjectId: string | null = null;

  constructor(
    private readonly scene: Scene,
    private readonly planetBuilder = new PlanetBuilder(),
  ) {
    this.scene.add(this.sun.object);
  }

  load(projects: readonly Project[], initialGalaxy: Galaxy): void {
    this.projects = projects;
    this.setActiveGalaxy(initialGalaxy);
  }

  private ensureGalaxy(galaxyId: string): void {
    if (this.cosmicGardenByGalaxyId.has(galaxyId)) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const planets: Planet[] = [];
    for (const project of this.projects) {
      if (project.galaxyId !== galaxyId) continue;
      const planet = this.planetBuilder.build(project);
      planets.push(planet);
      this.planets.push(planet);
      const orbit = new Orbit(
        planet.project.planet.orbit,
        planet.project.planet.surface.baseColor,
        project.parentProjectId !== undefined,
        reducedMotion,
      );
      this.orbits.push(orbit);
      this.labelAnchors.push({
        id: planet.project.id,
        galaxyId: planet.project.galaxyId,
        radius: planet.project.planet.shape.radius,
        position: new Vector3(),
      });
      this.projectByMesh.set(planet.selectableMesh, planet.project);
      this.planetByProjectId.set(planet.project.id, planet);
      this.orbitByProjectId.set(planet.project.id, orbit);
      this.scene.add(orbit.object, planet.orbitPlane);
    }

    // Attach after building every project so JSON ordering does not affect parenting.
    for (const planet of planets) {
      const parentId = planet.project.parentProjectId;
      if (parentId !== undefined) {
        const parent = this.planetByProjectId.get(parentId)!;
        parent.bodyAnchor.add(
          planet.orbitPlane,
          this.orbitByProjectId.get(planet.project.id)!.object,
        );
      }
    }

    const reducedEffects = (navigator.hardwareConcurrency ?? 8) <= 4 || reducedMotion;
    const garden = new CosmicGarden(
      planets.filter((planet) => planet.project.parentProjectId === undefined),
      reducedEffects,
    );
    this.cosmicGardenByGalaxyId.set(galaxyId, garden);
    this.scene.add(garden.object);
  }

  update(deltaSeconds: number): void {
    this.sun.update(deltaSeconds);

    for (const planet of this.planets) {
      if (planet.project.galaxyId !== this.activeGalaxyId) {
        continue;
      }

      const projectId = planet.project.id;
      const selected = projectId === this.selectedProjectId;
      const hovered = projectId === this.hoveredProjectId;
      planet.update(deltaSeconds);
      this.orbitByProjectId
        .get(projectId)
        ?.update(
          deltaSeconds,
          selected,
          hovered,
          planet.orbitPlane.rotation.y,
          this.selectedProjectId !== null && !selected,
        );
    }

    if (this.activeGalaxyId !== null) {
      this.cosmicGardenByGalaxyId.get(this.activeGalaxyId)?.update(deltaSeconds);
    }
  }

  getSelectableMeshes(): Mesh[] {
    return this.activeSelectableMeshes;
  }

  getProjectForMesh(mesh: Mesh): Project | undefined {
    return this.projectByMesh.get(mesh);
  }

  setSelected(projectId: string | null): void {
    this.selectedProjectId = projectId;
    if (this.activeGalaxyId !== null) {
      this.cosmicGardenByGalaxyId.get(this.activeGalaxyId)?.setSelected(projectId);
    }

    for (const planet of this.planets) {
      const selected = planet.project.id === projectId;
      planet.setSelected(selected, projectId !== null && !selected);
    }
  }

  setHovered(projectId: string | null): void {
    this.hoveredProjectId = projectId;

    for (const planet of this.planets) {
      planet.setHovered(planet.project.id === projectId);
    }
  }

  getLabelAnchors(): readonly PlanetLabelAnchor[] {
    for (const anchor of this.activeLabelAnchors) {
      const planet = this.planetByProjectId.get(anchor.id);

      if (planet !== undefined) {
        planet.selectableMesh.getWorldPosition(anchor.position);
      }
    }

    return this.activeLabelAnchors;
  }

  getFocusRadius(project: Project): number {
    return (
      this.planetByProjectId.get(project.id)?.focusRadius ?? project.planet.shape.radius
    );
  }

  copyProjectWorldPosition(projectId: string, target: Vector3): boolean {
    const planet = this.planetByProjectId.get(projectId);

    if (planet === undefined) {
      return false;
    }

    planet.selectableMesh.getWorldPosition(target);
    return true;
  }

  setActiveGalaxy(galaxy: Galaxy): void {
    this.ensureGalaxy(galaxy.id);
    this.activeGalaxyId = galaxy.id;
    this.selectedProjectId = null;
    this.hoveredProjectId = null;
    this.activeSelectableMeshes.length = 0;
    this.activeLabelAnchors.length = 0;

    for (const planet of this.planets) {
      const active = planet.project.galaxyId === galaxy.id;
      planet.orbitPlane.visible = active;
      this.orbitByProjectId.get(planet.project.id)!.object.visible = active;
      planet.setSelected(false, false);
      planet.setHovered(false);

      if (active) {
        this.activeSelectableMeshes.push(planet.selectableMesh);
      }
    }

    for (const anchor of this.labelAnchors) {
      if (anchor.galaxyId === galaxy.id) {
        this.activeLabelAnchors.push(anchor);
      }
    }

    this.cosmicGardenByGalaxyId.forEach((garden, galaxyId) => {
      garden.object.visible = galaxyId === galaxy.id;
      garden.setSelected(null);
    });
    this.sun.setProfile(galaxy.starProfile);
  }

  dispose(): void {
    this.scene.remove(this.sun.object);
    this.sun.dispose();
    this.cosmicGardenByGalaxyId.forEach((garden) => {
      this.scene.remove(garden.object);
      garden.dispose();
    });
    this.cosmicGardenByGalaxyId.clear();

    // Detach all satellite objects before traversing each planet's own resources.
    this.planets.forEach((planet) => planet.orbitPlane.removeFromParent());
    this.orbits.forEach((orbit) => orbit.object.removeFromParent());
    this.planets.forEach((planet) => {
      planet.dispose();
    });
    this.orbits.forEach((orbit) => {
      this.scene.remove(orbit.object);
      orbit.dispose();
    });
    this.projects = [];
    this.planets.length = 0;
    this.orbits.length = 0;
    this.activeSelectableMeshes.length = 0;
    this.labelAnchors.length = 0;
    this.activeLabelAnchors.length = 0;
    this.projectByMesh.clear();
    this.planetByProjectId.clear();
    this.orbitByProjectId.clear();
    this.selectedProjectId = null;
    this.hoveredProjectId = null;
    this.activeGalaxyId = null;
  }
}
