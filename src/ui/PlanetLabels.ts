import { Vector3, type PerspectiveCamera } from 'three';
import type { PlanetLabelAnchor } from '../solar-system/SolarSystem';
import { Sun } from '../solar-system/Sun';
import { occluded, placeLabel, type Disc, type Rect } from './labelLayout';
import type { Project } from '../data/Project';

interface PlanetLabelRenderState {
  slot: number;
  width: number;
  height: number;
  opacity: number;
  x: number;
  y: number;
}

export class PlanetLabels {
  private readonly labels = new Map<string, HTMLButtonElement>();
  private readonly renderStates = new Map<string, PlanetLabelRenderState>();

  private readonly reducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)',
  );
  private readonly point = new Vector3();
  private readonly origin = new Vector3();
  private readonly obstacles: HTMLElement[];
  private selected: string | null = null;
  private hovered: string | null = null;
  private readonly sizes = new ResizeObserver((entries) => {
    for (const entry of entries) {
      const label = entry.target as HTMLButtonElement;
      const state = this.renderStates.get(label.dataset.projectId ?? '');
      if (!state) continue;
      state.width = label.offsetWidth;
      state.height = label.offsetHeight;
    }
  });

  constructor(
    private readonly layer: HTMLElement,
    private readonly onSelect: (projectId: string) => void,
    private readonly onHover: (projectId: string | null) => void,
  ) {
    this.obstacles = Array.from(
      layer.parentElement!.querySelectorAll<HTMLElement>(
        '.site-header,.galaxy-switcher,.controls-hint,.project-panel',
      ),
    );
    layer.addEventListener('click', this.handleClick);
    layer.addEventListener('pointerover', this.handlePointerOver);
    layer.addEventListener('pointerout', this.handlePointerOut);
  }

  show(projects: Project[]): void {
    this.sizes.disconnect();
    this.labels.clear();
    this.renderStates.clear();
    const labels = projects.map((project) => {
      const label = document.createElement('button');
      label.className = 'planet-label';
      label.type = 'button';
      label.style.visibility = 'hidden';
      this.sizes.observe(label);
      label.dataset.projectId = project.id;
      label.style.setProperty('--planet-color', project.planet.surface.baseColor);
      const parent = projects.find(
        (candidate) => candidate.id === project.parentProjectId,
      );
      const satelliteName =
        project.name.replace(parent?.name ?? '', '').trim() || project.name;
      label.textContent = parent === undefined ? project.name : `☾ ${satelliteName}`;
      label.classList.toggle('satellite-label', project.parentProjectId !== undefined);
      label.setAttribute('aria-label', `${project.name} 프로젝트 보기`);
      label.setAttribute('aria-pressed', 'false');
      this.labels.set(project.id, label);
      this.renderStates.set(project.id, {
        slot: -1,
        width: 0,
        height: 0,
        opacity: 0,
        x: Number.NaN,
        y: Number.NaN,
      });
      return label;
    });

    this.layer.replaceChildren(...labels);
  }

  setSelected(projectId: string | null): void {
    this.selected = projectId;
    this.labels.forEach((label, labelProjectId) => {
      const selected = labelProjectId === projectId;
      label.classList.toggle('is-selected', selected);
      label.setAttribute('aria-pressed', String(selected));
    });
  }

  setHovered(projectId: string | null): void {
    this.hovered = projectId;
    this.labels.forEach((label, labelProjectId) => {
      label.classList.toggle('is-hovered', labelProjectId === projectId);
    });
  }

  update(
    anchors: readonly PlanetLabelAnchor[],
    camera: PerspectiveCamera,
    width: number,
    height: number,
  ): void {
    const taken: Rect[] = [];
    for (const el of this.obstacles) {
      if (el.hidden) continue;
      const rect = el.getBoundingClientRect();
      if (rect.width && rect.height) taken.push(rect);
    }
    const bodies: Disc[] = [];
    const project = (id: string, position: Vector3, radius: number) => {
      const point = this.point.copy(position).applyMatrix4(camera.matrixWorldInverse);
      const depth = -point.z;
      if (depth <= camera.near || depth > camera.far) return;
      point.applyMatrix4(camera.projectionMatrix);
      bodies.push({
        id,
        x: ((point.x + 1) * width) / 2,
        y: ((1 - point.y) * height) / 2,
        radius: (radius * height * camera.projectionMatrix.elements[5]) / (2 * depth),
        depth,
      });
    };
    project('', this.origin, Sun.radius);
    for (const anchor of anchors) project(anchor.id, anchor.position, anchor.radius);
    const focused = (document.activeElement as HTMLElement | null)?.dataset.projectId;
    const priority = (id: string) =>
      id === focused ? 4 : id === this.selected ? 3 : id === this.hovered ? 2 : 0;
    bodies.sort((a, b) => priority(b.id) - priority(a.id) || a.depth - b.depth);
    const visible = new Set<string>();
    for (const body of bodies) {
      const state = this.renderStates.get(body.id);
      if (!state || !state.width) continue;
      const important = priority(body.id) > 0;
      if (body.x < 0 || body.y < 0 || body.x > width || body.y > height) continue;
      if (body.id !== this.selected && body.id !== focused && occluded(body, bodies))
        continue;
      const result = placeLabel(
        body,
        state,
        { width, height },
        taken,
        bodies,
        state.slot,
        important,
      );
      if (!result) continue;
      const { rect, slot } = result;
      taken.push(rect);
      visible.add(body.id);
      const label = this.labels.get(body.id)!;
      if (state.x !== rect.x || state.y !== rect.y) {
        label.style.transform = `translate3d(${rect.x}px, ${rect.y}px, 0)`;
        state.x = rect.x;
        state.y = rect.y;
      }
      if (state.slot !== slot && !this.reducedMotion.matches) {
        // Fade at the destination so a relocation never sweeps through another label.
        label.animate([{ opacity: 0.25 }, {}], { duration: 155, easing: 'ease-out' });
      }
      state.slot = slot;
      const opacity = important
        ? 1
        : Math.round(
            100 *
              Math.max(
                0.68,
                Math.min(this.selected ? 0.76 : 1, 1.17 - body.depth * 0.011),
              ),
          ) / 100;
      if (state.opacity !== opacity) {
        label.style.opacity = String(opacity);
        state.opacity = opacity;
      }
    }
    for (const [id, label] of this.labels) {
      const visibility = visible.has(id) ? 'visible' : 'hidden';
      if (label.style.visibility !== visibility) {
        label.style.visibility = visibility;
        if (visibility === 'hidden') this.renderStates.get(id)!.slot = -1;
      }
    }
  }

  dispose(): void {
    this.layer.removeEventListener('click', this.handleClick);
    this.layer.removeEventListener('pointerover', this.handlePointerOver);
    this.layer.removeEventListener('pointerout', this.handlePointerOut);
    this.sizes.disconnect();
    this.labels.clear();
    this.renderStates.clear();
  }

  private readonly handleClick = (event: Event): void => {
    const projectId = this.findLabel(event.target)?.dataset.projectId;
    if (projectId !== undefined) {
      this.onSelect(projectId);
    }
  };

  private readonly handlePointerOver = (event: PointerEvent): void => {
    const label = this.findLabel(event.target);
    if (label !== null && !label.contains(event.relatedTarget as Node | null)) {
      this.onHover(label.dataset.projectId ?? null);
    }
  };

  private readonly handlePointerOut = (event: PointerEvent): void => {
    const label = this.findLabel(event.target);
    if (label !== null && !label.contains(event.relatedTarget as Node | null)) {
      this.onHover(null);
    }
  };

  private findLabel(target: EventTarget | null): HTMLButtonElement | null {
    return target instanceof Element
      ? target.closest<HTMLButtonElement>('.planet-label')
      : null;
  }
}
