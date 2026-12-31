import { Vector3 } from 'three';
import type { PlanetTheme } from './Relief';

export const blossom: PlanetTheme = (world) => {
  const water = (p: Vector3) => world.noise(p, 2.7);
  const height = (p: Vector3) =>
    water(p) < 0.34 ? 0.879 : 0.89 + 0.058 * world.noise(p, 4);
  world.shell(10, height, (p) => {
    const n = water(p);
    return n < 0.25
      ? '#297e9c'
      : n < 0.34
        ? '#55bec1'
        : n < 0.39
          ? '#cae6bf'
          : n < 0.54
            ? '#7fc49e'
            : '#508e81';
  });
  const wood = ['#61334e', '#86455a', '#442943'];
  function branch(start: Vector3, end: Vector3, width: number) {
    const dir = end.clone().sub(start).normalize();
    const axis = new Vector3(0, 1, 0);
    if (Math.abs(dir.y) > 0.9) axis.set(1, 0, 0);
    axis.cross(dir).normalize();
    const edge = (i: number) => axis.clone().applyAxisAngle(dir, i * Math.PI * 0.4);
    for (let i = 0; i < 5; i++) {
      const a = edge(i),
        b = edge(i + 1);
      const v = start.clone().addScaledVector(a, width);
      const w = end.clone().addScaledVector(b, width * 0.56);
      world.triangle(v, start.clone().addScaledVector(b, width), w, wood[i % 3]!);
      world.triangle(v, w, end.clone().addScaledVector(a, width * 0.56), wood[i % 3]!);
    }
  }
  world.sites(24, (p) => {
    if (water(p) < 0.35) return;
    const size = 0.82 + world.random() * 0.36;
    const phase = world.random() * 2 * Math.PI;
    const root = p.clone().multiplyScalar(height(p) - 0.035);
    const fork = world.offset(p, phase, 0.035).multiplyScalar(height(p) + 0.123 * size);
    branch(root, fork, 0.042 * size);
    for (let i = 0; i < 4; i++) {
      const angle = phase + (2 * Math.PI * i) / 3;
      const axis = i === 3 ? p : world.offset(p, angle, 0.111 * size);
      const crown = axis
        .clone()
        .multiplyScalar(
          height(p) + (i === 3 ? 0.333 : 0.228 + world.random() * 0.044) * size,
        );
      branch(fork.clone().addScaledVector(p, -0.015), crown, 0.024 * size);
      const w = (0.089 + world.random() * 0.037) * size;
      world.stone(crown, w, i === 3 ? '#ffd6dc' : '#d95289', 0.72);
      for (let j = 0; j < 2; j++) {
        const bud = world
          .offset(axis, angle + j * Math.PI, w * 0.58)
          .multiplyScalar(crown.length() + w * 0.34);
        world.stone(
          bud,
          w * 0.77,
          ['#ff9bb7', '#ffbdd1', '#fff0df'][(i + j) % 3]!,
          0.75,
        );
      }
    }
  });
  // Small drifts of fallen petals on the grass and ponds.
  world.sites(86, (p) => {
    const center = p.clone().multiplyScalar(height(p) + 0.012);
    const a = world.offset(p, 0, 0.018).sub(p);
    const b = world.offset(p, Math.PI / 2, 0.011).sub(p);
    const tip = center.clone().add(a),
      base = center.clone().sub(a);
    world.triangle(tip, center.clone().add(b), base, '#ffb1cc');
    world.triangle(base, center.clone().sub(b), tip, '#ffe3e6');
  });
};
