import { Vector3 } from 'three';
import type { StarProfile } from '../../data/Project';
import { FacetLayer, StarLayers } from './FacetLayer';

function point(angle: number, height: number, radius: number) {
  return new Vector3(Math.cos(angle) * radius, height, Math.sin(angle) * radius);
}

function shard(
  layer: FacetLayer,
  center: Vector3,
  axis: Vector3,
  width: number,
  length: number,
  colors: string[],
) {
  const tip = center.clone().addScaledVector(axis, length);
  const root = center.clone().addScaledVector(axis, -length);
  const side = axis
    .clone()
    .cross(new Vector3(0, 0, 1))
    .normalize();
  const ring = Array.from({ length: 4 }, (_, i) =>
    center
      .clone()
      .addScaledVector(side.clone().applyAxisAngle(axis, (i * Math.PI) / 2), width),
  );
  for (let i = 0; i < 4; i++) {
    const a = ring[i]!,
      b = ring[(i + 1) % 4]!;
    layer.triangle(a, b, tip, colors[i]!);
    layer.triangle(a, b, root, colors[(i + 1) % 4]!);
  }
}

export function prism(profile: StarProfile) {
  const layers = new StarLayers(0.56);
  const gem = new FacetLayer();
  const { base, middle, hot } = profile.colors;
  const palette = [
    '#774dea',
    middle,
    '#5040ba',
    '#8f6cff',
    '#6138ac',
    '#8ed8ff',
    base,
    '#ce94ff',
  ];
  const step = Math.PI / 4;
  const phase = profile.seed * 0.013;
  // Separate beveled halves leave a luminous seam at the equator.
  for (const sign of [-1, 1]) {
    for (let i = 0; i < 8; i++) {
      const a = i * step + phase;
      const b = a + step;
      const bottom = point(a + 0.024, sign * 0.134, 0.86);
      const next = point(b - 0.024, sign * 0.134, 0.86);
      const shoulder = point(a + 0.033, sign * 0.57, 0.71);
      const edge = point(b - 0.033, sign * 0.57, 0.71);
      const apex = new Vector3(0, sign * 1.41, 0);
      const inset = point(a, sign * 0.067, 0.55);
      const back = point(b, sign * 0.067, 0.55);
      gem.phase = i * 1.67 + sign;
      gem.lift = 0.035;
      gem.triangle(bottom, next, shoulder, palette[i]!);
      gem.triangle(shoulder, next, edge, palette[(i + 3) % 8]!);
      gem.triangle(shoulder, edge, apex, palette[(i + 1) % 8]!);
      gem.triangle(edge, point(b + 0.033, sign * 0.57, 0.71), apex, hot);
      gem.triangle(bottom, next, back, '#98edff');
      gem.triangle(bottom, back, inset, hot);
    }
  }
  layers.add(gem, profile.flowSpeed * 4, -0.19);
  for (const sign of [-1, 1]) {
    const band = new FacetLayer();
    const count = sign === 1 ? 10 : 16;
    for (let i = 0; i < count; i++) {
      const a = (i * 2 * Math.PI) / count + phase;
      const main = sign === 1;
      const center = point(a, 0.09 * Math.sin(a * 3), main ? 1.26 : 1.62);
      const axis = point(a + 0.42, 1, 0.36).normalize();
      const scale = main
        ? 0.86 + 0.22 * Math.cos(3 * a)
        : 0.42 + 0.14 * Math.cos(5 * a);
      band.phase = i * 2.3;
      band.lift = 0.068;
      shard(
        band,
        center,
        axis,
        0.126 * scale,
        0.33 * scale,
        main ? [hot, '#7cdcff', base, '#c899ff'] : ['#90ffff', middle, hot, base],
      );
    }
    layers.add(band, sign * profile.flowSpeed * (sign === 1 ? 8 : 5), sign * 0.48);
  }
  return layers;
}
