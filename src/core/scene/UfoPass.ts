import {
  CylinderGeometry,
  Group,
  SphereGeometry,
  type BufferGeometry,
  type PerspectiveCamera,
} from 'three';
import { spacecraft } from './spacecraft';

function saucer() {
  const parts: [BufferGeometry, string][] = [
    [
      new SphereGeometry(0.44, 12, 6, 0, Math.PI * 2, 0, Math.PI / 2)
        .scale(1, 0.86, 1)
        .translate(0, 0.16, 0),
      '#8bfff5',
    ],
    [new CylinderGeometry(0.43, 1, 0.2, 16).translate(0, 0.11, 0), '#c6a7ff'],
    [new CylinderGeometry(1, 1, 0.065, 16), '#86fff7'],
    [new CylinderGeometry(1, 0.46, 0.19, 16).translate(0, -0.12, 0), '#624fa6'],
    [new CylinderGeometry(0.42, 0.27, 0.11, 12).translate(0, -0.25, 0), '#65fff6'],
  ];
  for (let i = 0; i < 10; i++) {
    const angle = (i * Math.PI) / 5;
    parts.push([
      new SphereGeometry(0.065, 6, 4).translate(
        0.79 * Math.cos(angle),
        0.102,
        0.79 * Math.sin(angle),
      ),
      i % 2 ? '#fff1aa' : '#fbfcff',
    ]);
  }
  return spacecraft(parts);
}

export class UfoPass {
  readonly object = new Group();
  private readonly ship = saucer();
  private readonly reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    .matches;
  private delay = 14 + Math.random() * 10;
  private elapsed = 0;
  private reach = 0;
  private height = 0;
  private side = 1;
  constructor() {
    this.object.name = 'passing-ufo';
    this.object.add(this.ship);
    this.object.visible = false;
  }
  get active() {
    return this.object.visible;
  }
  update(delta: number, camera: PerspectiveCamera, allowStart = true) {
    if (this.reduced) return;
    if (!this.active) {
      this.delay -= delta;
      if (this.delay > 0 || !allowStart) return;
      this.object.position.copy(camera.position);
      this.object.quaternion.copy(camera.quaternion);
      this.height = 88 * Math.tan((camera.fov * Math.PI) / 360);
      this.reach = this.height * camera.aspect;
      this.side = Math.random() < 0.5 ? -1 : 1;
      this.ship.scale.setScalar(
        this.height * 0.061 * Math.min(1, Math.sqrt(camera.aspect)),
      );
      this.elapsed = 0;
      this.object.visible = true;
    } else this.elapsed += delta;
    const t = this.elapsed / 3.6;
    if (t >= 1) {
      this.object.visible = false;
      this.delay = 48 + Math.random() * 36;
      return;
    }
    // Coast into view, dip, then bank up and accelerate away.
    const dash = Math.max(0, (t - 0.63) / 0.37);
    const x = -1.18 + 1.65 * t + 0.75 * dash * dash;
    const y = 0.59 - 0.21 * Math.sin(t * Math.PI) + 0.16 * dash * dash;
    this.ship.position.set(this.side * x * this.reach, y * this.height, -88);
    this.ship.rotation.set(
      0.34 + 0.13 * Math.sin(t * 8),
      t * 4,
      this.side * (0.32 * dash - 0.14 * Math.cos(t * Math.PI)),
    );
  }
  dispose() {
    this.ship.geometry.dispose();
    this.ship.material.dispose();
    this.object.clear();
  }
}
