import { Color, IcosahedronGeometry, Vector3 } from 'three';
import type { StarProfile } from '../../data/Project';
import { sampleSeededNoise } from '../../planets/generators/seededNoise';
import { FacetLayer, StarLayers } from './FacetLayer';

function prominence(layer: FacetLayer, axis: Vector3, angle: number, height: number) {
  const along = new Vector3(0, 1, 0)
    .cross(axis)
    .normalize()
    .applyAxisAngle(axis, angle);
  const normal = axis.clone().cross(along);
  const halfWidth = height * 0.74;
  const segments = 14;
  let last: Vector3[] = [];
  for (let i = 0; i <= segments; i++) {
    const t = (i * Math.PI) / segments;
    const center = axis
      .clone()
      .multiplyScalar(1.035 + height * Math.sin(t))
      .addScaledVector(along, halfWidth * (Math.cos(t) + 0.49 * Math.sin(t)))
      .addScaledVector(normal, 0.07 * Math.sin(2 * t));
    const tangent = axis
      .clone()
      .multiplyScalar(height * Math.cos(t))
      .addScaledVector(along, halfWidth * (0.49 * Math.cos(t) - Math.sin(t)))
      .normalize();
    const radius = 0.091 - 0.064 * Math.sin(t) + 0.014 * Math.sin(t * 5 + angle);
    const ring = Array.from({ length: 5 }, (_, j) =>
      center
        .clone()
        .addScaledVector(
          normal.clone().applyAxisAngle(tangent, (j * 2 * Math.PI) / 5),
          radius,
        ),
    );
    for (let j = 0; j < last.length; j++) {
      const k = (j + 1) % 5;
      const paint = ['#ff7620', '#ffd347', '#fff8bc', '#ffb216', '#ff531a'][j]!;
      layer.triangle(last[j]!, last[k]!, ring[k]!, paint);
      layer.triangle(last[j]!, ring[k]!, ring[j]!, paint);
    }
    // Taper the outer edge into torn tongues of plasma.
    if (i > 1 && i < segments - 1) {
      const heightOffset = 0.038 + 0.12 * (0.5 + 0.5 * Math.sin(angle * 7 + i * 3.8));
      const tip = center
        .clone()
        .addScaledVector(axis, heightOffset)
        .addScaledVector(along, -0.077);
      layer.triangle(last[0]!, ring[0]!, tip, '#ff9820');
      layer.triangle(last[1]!, ring[1]!, tip, '#ffe563');
    }
    last = ring;
  }
}

export function solar(profile: StarProfile) {
  const layers = new StarLayers(0.92);
  const crust = new FacetLayer();
  const sphere = new IcosahedronGeometry(1, 3);
  const vertices = sphere.getAttribute('position');
  const noise = (p: Vector3) =>
    sampleSeededNoise(p.x * 2.6, p.y * 2.6, p.z * 2.6, profile.seed);
  const amber = new Color('#fb420a'),
    gold = new Color(profile.colors.middle);
  for (let i = 0; i < vertices.count; i += 3) {
    const points = [0, 1, 2].map((j) =>
      new Vector3().fromBufferAttribute(vertices, i + j),
    );
    const center = points[0]!.clone().add(points[1]!).add(points[2]!).normalize();
    const heat = noise(center);
    const gap = 0.013 + 0.135 * Math.max(0, heat - 0.47) * 2;
    for (const p of points) p.lerp(center, gap).setLength(1.153 + noise(p) * 0.086);
    crust.phase = heat * 11;
    crust.lift = 0.012;
    const color = amber.clone().lerp(gold, Math.min(1, heat ** 2 * 1.66));
    crust.triangle(points[0]!, points[1]!, points[2]!, color);
    if (heat > 0.55 && i % 9 === 0) {
      const fragment = points.map((p) =>
        p
          .clone()
          .lerp(center, 0.72)
          .setLength(1.26 + heat * 0.23),
      );
      crust.phase = i * 0.18;
      crust.lift = 0.26;
      crust.triangle(fragment[0]!, fragment[1]!, fragment[2]!, profile.colors.hot);
      crust.phase = heat * 11;
      crust.lift = 0.012;
    }
    for (let j = 0; j < 3; j++) {
      const a = points[j]!,
        b = points[(j + 1) % 3]!;
      const c = a.clone().setLength(1.035),
        d = b.clone().setLength(1.035);
      crust.triangle(a, b, c, '#fff4a5');
      crust.triangle(c, b, d, profile.colors.hot);
    }
  }
  sphere.dispose();
  const loops = new FacetLayer();
  for (let i = 0; i < 10; i++) {
    const y = 1 - (i + 0.5) / 5;
    const r = Math.sqrt(1 - y * y),
      a = i * 2.39996 + profile.seed * 0.003;
    const axis = new Vector3(r * Math.cos(a), y, r * Math.sin(a));
    loops.phase = i * 1.96;
    loops.lift = 0.39;
    prominence(loops, axis, a * 0.73, 0.43 + 0.24 * noise(axis));
  }
  layers.add(crust, profile.flowSpeed, 0.17);
  layers.add(loops, profile.flowSpeed, 0.17);
  return layers;
}
