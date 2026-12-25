import type { Vector3 } from 'three';
import type { PlanetTheme } from './Relief';

export const moon: PlanetTheme = (world) => buildMoon(world, false);

export function buildMoon(world: Parameters<PlanetTheme>[0], satellite: boolean) {
  const craters: { axis: Vector3; size: number }[] = [];
  world.sites(satellite ? 9 : 40, (axis) =>
    craters.push({
      axis,
      size: (satellite ? 0.26 : 0.112) + world.random() ** 2 * 0.209,
    }),
  );
  // A single continuous surface forms both the recessed floor and the raised rim.
  const distance = (p: Vector3) => {
    let nearest = Infinity;
    for (const { axis, size } of craters)
      nearest = Math.min(nearest, p.distanceToSquared(axis) / (size * size));
    return Math.sqrt(nearest);
  };
  world.shell(
    satellite ? 6 : 18,
    (p) => {
      const d = distance(p);
      const rim = Math.max(0, 1 - Math.abs(d - 1) * 3.7);
      const depth = Math.max(0, 1 - d * d);
      return 0.98 + 0.043 * world.noise(p, 5) + 0.066 * rim - 0.118 * depth;
    },
    (p) => {
      const d = distance(p);
      if (d < 0.55) return '#504c64';
      if (d < 0.85) return '#89798a';
      if (d < 1.13) return '#f7ddbe';
      const n = world.noise(p, 3);
      return n < 0.31
        ? '#736c7d'
        : n < 0.52
          ? '#aea1a0'
          : n < 0.68
            ? '#d4c4b4'
            : '#e6d6c6';
    },
  );
}
