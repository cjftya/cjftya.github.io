import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  Color,
  DynamicDrawUsage,
  MeshBasicMaterial,
  Mesh,
  Vector3,
  type PerspectiveCamera,
} from 'three';

const MAX_SPARKS = 12;
const VERTICES = (MAX_SPARKS + 2) * 6;
const BACKGROUND_DISTANCE = 90;

export class MeteorField {
  readonly object: Mesh<BufferGeometry, MeshBasicMaterial>;

  private readonly geometry = new BufferGeometry();
  private readonly material = new MeshBasicMaterial({
    vertexColors: true,
    transparent: true,
    opacity: 0,
    depthWrite: false,
    blending: AdditiveBlending,
  });
  private readonly positions = new Float32Array(VERTICES * 3);
  private readonly colors = new Float32Array(VERTICES * 3);
  private readonly start = new Vector3();
  private readonly direction = new Vector3();
  private readonly head = new Vector3();
  private sparks = 0;
  private readonly prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)',
  ).matches;
  private readonly isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;
  private activeElapsedSeconds: number | null = null;
  private secondsUntilNext = this.getNextDelay();
  private secondsUntilLarge = this.randomBetween(35, 60);
  private durationSeconds = 0.8;
  private travelDistance = 18;
  private tailLength = 4.6;
  private peakOpacity = 0.62;

  constructor() {
    this.geometry.setAttribute(
      'position',
      new BufferAttribute(this.positions, 3).setUsage(DynamicDrawUsage),
    );
    this.geometry.setAttribute('color', new BufferAttribute(this.colors, 3));
    this.geometry.setDrawRange(0, 0);
    this.paint(0, '#faffff', '#86eaff', '#4838d9');
    this.paint(1, '#ffffff', '#fffbdc', '#43a3ff');
    for (let i = 0; i < MAX_SPARKS; i++)
      this.paint(i + 2, '#fff8df', i % 2 ? '#ffae64' : '#6defff', '#6740c8');

    this.object = new Mesh(this.geometry, this.material);
    this.object.frustumCulled = false;
  }

  get active(): boolean {
    return this.activeElapsedSeconds !== null;
  }

  update(deltaSeconds: number, camera: PerspectiveCamera, allowSpawn = true): void {
    if (this.prefersReducedMotion) {
      return;
    }

    if (!this.active && !allowSpawn) return;

    this.secondsUntilLarge -= deltaSeconds;
    if (this.activeElapsedSeconds === null) {
      this.secondsUntilNext -= deltaSeconds;
      if (this.secondsUntilLarge <= 0 || this.secondsUntilNext <= 0) {
        this.spawn(camera, this.secondsUntilLarge <= 0);
      }
      return;
    }

    this.activeElapsedSeconds += deltaSeconds;
    const progress = this.activeElapsedSeconds / this.durationSeconds;

    if (progress >= 1) {
      this.activeElapsedSeconds = null;
      this.material.opacity = 0;
      this.geometry.setDrawRange(0, 0);
      this.secondsUntilNext = this.getNextDelay();
      return;
    }

    this.updateSegments(progress);
    this.material.opacity = Math.sin(progress * Math.PI) * this.peakOpacity;
  }

  dispose(): void {
    this.geometry.dispose();
    this.material.dispose();
  }

  private spawn(camera: PerspectiveCamera, large: boolean): void {
    // Snapshot the current view so the event begins on screen, including on phones
    // and while inspecting a planet. It remains in world space during its flight.
    this.object.position.copy(camera.position);
    this.object.quaternion.copy(camera.quaternion);
    const halfHeight = Math.tan((camera.fov * Math.PI) / 360) * BACKGROUND_DISTANCE;
    const halfWidth = halfHeight * camera.aspect;
    const span = Math.min(halfHeight, halfWidth);
    const reverse = Math.random() < 0.5 ? -1 : 1;
    this.start.set(
      -reverse * this.randomBetween(0.35, 0.7) * halfWidth,
      this.randomBetween(0.35, 0.7) * halfHeight,
      -BACKGROUND_DISTANCE,
    );
    this.direction.set(reverse, -this.randomBetween(0.35, 0.65), 0).normalize();
    this.durationSeconds = large ? 1.5 : 0.8;
    this.travelDistance = span * (large ? 1.65 : 1.25);
    this.tailLength = span * (large ? 0.65 : 0.38);
    this.peakOpacity = large ? 0.98 : 0.84;
    if (large) {
      this.secondsUntilLarge = this.randomBetween(35, 60);
    }
    this.activeElapsedSeconds = 0;
    this.sparks = large ? MAX_SPARKS : 5;
    this.geometry.setDrawRange(0, (this.sparks + 2) * 6);
    this.updateSegments(0);
  }

  private updateSegments(progress: number): void {
    const travel = this.travelDistance * progress * (0.76 + 0.24 * progress);
    this.head.copy(this.start).addScaledVector(this.direction, travel);
    const length =
      this.tailLength * Math.min(1, 0.1 + progress * 4) * (1 + 0.16 * progress);
    const width = this.tailLength * 0.021;
    this.streak(0, 0, 0, length, width);
    this.streak(1, -width * 0.4, 0, length * 0.53, width * 0.55);
    for (let i = 0; i < this.sparks; i++) {
      const age = (progress * 2.7 + i * 0.618) % 1;
      const spread = (i % 2 ? 1 : -1) * (0.04 + 0.022 * (i % 4));
      this.streak(
        i + 2,
        age * length * 0.89,
        spread * length * age * age,
        length * (0.035 + 0.06 * (i % 3)) * (1 - age),
        width * 0.43 * (1 - age),
      );
    }
    this.geometry.getAttribute('position').needsUpdate = true;
  }

  // Two triangles form a bright point and a tapered, colored wake.
  private streak(
    index: number,
    lag: number,
    side: number,
    length: number,
    width: number,
  ) {
    const { x, y } = this.direction;
    const tipX = this.head.x - x * lag - y * side;
    const tipY = this.head.y - y * lag + x * side;
    const shoulder = Math.min(width * 1.6, length * 0.25);
    let cursor = index * 18;
    for (let vertex = 0; vertex < 6; vertex++) {
      const back = vertex === 0 ? 0 : vertex === 4 ? length : shoulder;
      const lateral =
        vertex === 1 || vertex === 3
          ? width
          : vertex === 2 || vertex === 5
            ? -width
            : 0;
      this.positions[cursor++] = tipX - x * back - y * lateral;
      this.positions[cursor++] = tipY - y * back + x * lateral;
      this.positions[cursor++] = this.head.z;
    }
  }

  private paint(index: number, tip: string, edge: string, end: string) {
    [tip, edge, edge, edge, end, edge].forEach((hex, i) => {
      new Color(hex)
        .multiplyScalar(i === 4 ? 0.005 : 1)
        .toArray(this.colors, index * 18 + i * 3);
    });
  }

  private getNextDelay(): number {
    const minimum = this.isCoarsePointer ? 9 : 6;
    const range = this.isCoarsePointer ? 7 : 6;
    return minimum + Math.random() * range;
  }

  private randomBetween(minimum: number, maximum: number): number {
    return minimum + Math.random() * (maximum - minimum);
  }
}
