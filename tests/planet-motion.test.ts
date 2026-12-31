import { Mesh, MeshStandardMaterial, Vector3 } from 'three';
import { Orbit } from '../src/solar-system/Orbit';
import { expect, it } from 'vitest';
import { PlanetBuilder } from '../src/planets/PlanetBuilder';
import { createSatellite } from '../src/planets/companions';
import { createValidProjectCollection } from './fixtures';

it('keeps the core fixed and moves island vertices together inside the ring clearance', async () => {
  const project = createValidProjectCollection().projects[0]!;
  project.planet.theme = 'islands';
  const planet = await new PlanetBuilder().build(project);
  const mesh = planet.selectableMesh;
  const index = mesh.geometry.getAttribute('position').count - 1;
  const point = (i: number) => mesh.getVertexPosition(i, new Vector3());
  const core = point(0),
    tip = point(index),
    edge = point(index - 1);
  let travel = 0;
  for (let i = 0; i < 16; i++) {
    planet.update(0.5);
    expect(point(0)).toEqual(core);
    const delta = point(index).sub(tip);
    travel = Math.max(travel, delta.length());
    expect(delta.distanceTo(point(index - 1).sub(edge))).toBeLessThan(1e-6);
    expect(point(index).length()).toBeLessThan(mesh.geometry.boundingSphere!.radius);
  }
  expect(travel).toBeGreaterThan(project.planet.shape.radius * 0.03);
  planet.dispose();
});

it('uses a lit, colored and uneven moon surface', () => {
  const settings = createValidProjectCollection().projects[0]!.planet;
  const moon = createSatellite(settings).children[0]!;
  if (!(moon instanceof Mesh)) throw Error('missing satellite geometry');
  expect(moon.material).toBeInstanceOf(MeshStandardMaterial);
  const colors = moon.geometry.getAttribute('color');
  expect(new Set(colors.array).size).toBeGreaterThan(10);
  const positions = moon.geometry.getAttribute('position');
  const radii = Array.from({ length: positions.count }, (_, i) =>
    new Vector3().fromBufferAttribute(positions, i).length(),
  );
  expect(Math.max(...radii) / Math.min(...radii)).toBeGreaterThan(1.1);
  moon.geometry.dispose();
  moon.material.dispose();
});

it('keeps a moving planet on the inclined orbit at every quarter turn', () => {
  const project = createValidProjectCollection().projects[0]!;
  const settings = project.planet.orbit;
  settings.inclination = 18;
  settings.startAngle = 0;
  settings.speed = Math.PI / 2;
  const planet = new PlanetBuilder().build(project);
  const orbit = new Orbit(settings, '#bbccff');
  for (let i = 0; i < 4; i++) {
    planet.update(1);
    const position = orbit.object.worldToLocal(
      planet.bodyAnchor.getWorldPosition(new Vector3()),
    );
    expect(position.y).toBeCloseTo(0, 6);
    expect(position.length()).toBeCloseTo(settings.radius, 6);
    expect(position.z).toBeCloseTo(
      -settings.radius * Math.sin(planet.orbitPlane.rotation.y),
      6,
    );
  }
  planet.dispose();
  orbit.dispose();
});
