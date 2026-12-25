import {
  BoxGeometry,
  PlaneGeometry,
  CylinderGeometry,
  Group,
  IcosahedronGeometry,
  Mesh,
  MeshBasicMaterial,
  Vector3,
  type BufferGeometry,
  type PerspectiveCamera,
} from 'three';
import { spacecraft } from './spacecraft';

function createProbeHull() {
  const parts: [BufferGeometry, string][] = [
    [new BoxGeometry(0.66, 0.57, 0.55), '#f2f6ff'],
    [new BoxGeometry(0.36, 0.59, 0.59), '#ffb441'],
    [new CylinderGeometry(0.38, 0.095, 0.21, 8).translate(0, 0.41, 0), '#e2f6ff'],
    [new CylinderGeometry(0.025, 0.025, 0.32, 4).translate(0, 0.62, 0), '#ffd57c'],
    [new BoxGeometry(1.32, 0.09, 0.09), '#f5c785'],
  ];
  for (const side of [-1, 1]) {
    const x = side * 1.05;
    parts.push([new BoxGeometry(1.02, 0.68, 0.065).translate(x, 0, 0), '#86eaff']);
    for (let column = -1; column <= 1; column++) {
      for (const row of [-1, 1]) {
        parts.push([
          new PlaneGeometry(0.278, 0.262).translate(
            x + column * 0.315,
            row * 0.154,
            0.035,
          ),
          column === 0 ? '#4664de' : '#294ba6',
        ]);
      }
    }
  }
  return spacecraft(parts);
}

export class DistantProbe {
  readonly object = new Group();
  private readonly hull = createProbeHull();
  private readonly beacon = new Mesh(
    new IcosahedronGeometry(0.09, 0),
    new MeshBasicMaterial({
      color: '#a2fff1',
      transparent: true,
      opacity: 0.45,
      depthWrite: false,
    }),
  );
  private readonly skyOffset = new Vector3();
  private initialized = false;
  private elapsed = 0;
  private readonly reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    .matches;

  constructor() {
    this.object.name = 'distant-probe';
    this.beacon.position.set(0, 0.8, 0);
    this.hull.add(this.beacon);
    this.hull.rotation.set(0.29, -0.35, -0.3);
    this.object.add(this.hull);
  }

  update(deltaSeconds: number, camera: PerspectiveCamera): void {
    if (!this.initialized) {
      const halfHeight = Math.tan((camera.fov * Math.PI) / 360) * 80;
      this.skyOffset.set(-halfHeight * camera.aspect * 0.7, halfHeight * 0.48, -80);
      this.skyOffset.applyQuaternion(camera.quaternion).setLength(85);
      this.object.quaternion.copy(camera.quaternion);
      this.initialized = true;
    }
    // A distant sky landmark: zooming never brings it into the foreground.
    this.object.position.copy(camera.position).add(this.skyOffset);
    this.object.scale.setScalar(1.85 * Math.min(1, Math.sqrt(camera.aspect)));
    if (this.reducedMotion) return;
    this.elapsed += deltaSeconds;
    this.hull.rotation.y = -0.35 + Math.sin(this.elapsed * 0.06) * 0.12;
    this.hull.rotation.z = -0.3 + Math.sin(this.elapsed * 0.045) * 0.06;
    const signal = Math.max(0, Math.cos((this.elapsed * Math.PI) / 3));
    this.beacon.material.opacity = 0.48 + Math.pow(signal, 6) * 0.52;
  }

  dispose(): void {
    this.hull.geometry.dispose();
    this.hull.material.dispose();
    this.beacon.geometry.dispose();
    this.beacon.material.dispose();
    this.object.clear();
  }
}
