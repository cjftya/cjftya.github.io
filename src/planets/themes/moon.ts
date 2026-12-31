import type { Vector3 } from 'three';
import type { PlanetTheme } from './Relief';

export const moon: PlanetTheme = (world) => {
  const basins: { axis: Vector3; width: number }[] = [];
  // Two old basins, smaller impacts and uneven stretches of undisturbed highland.
  world.sites(2, (axis) => basins.push({ axis, width: 0.32 + world.random() * 0.09 }));
  world.sites(43, (axis) => {
    if (world.noise(axis, 2.4) < 0.34) return;
    const width = 0.064 + world.random() ** 2 * 0.158;
    if (basins.every((b) => axis.distanceTo(b.axis) > b.width * 0.85 + width))
      basins.push({ axis, width });
  });
  const terrain = (p: Vector3) => {
    let d = Infinity,
      width = 0;
    for (const basin of basins) {
      const r = p.distanceToSquared(basin.axis) / basin.width ** 2;
      if (r < d) {
        d = r;
        width = basin.width;
      }
    }
    const rock = world.noise(p, 5.2);
    const region = world.noise(p, 2.2);
    const edge = Math.sqrt(d) * (0.93 + rock * 0.14);
    return { region, rock, edge, width };
  };
  world.shell(
    20,
    (p) => {
      const { region, rock, edge, width } = terrain(p);
      const rim = Math.max(0, 1 - Math.abs(edge - 1) * 4);
      const bowl = Math.max(0, 1 - edge ** 2);
      return (
        0.951 +
        0.068 * region +
        0.044 * rock +
        Math.min(width, 0.28) * (0.14 * rim - 0.245 * bowl)
      );
    },
    (p) => {
      const { region, rock, edge } = terrain(p);
      if (edge < 0.68) return rock < 0.46 ? '#645d70' : '#887987';
      if (edge < 0.91) return '#aa9799';
      if (edge < 1.13) return rock < 0.5 ? '#e6cfb8' : '#f2e3ce';
      const n = region * 0.68 + rock * 0.32;
      return n < 0.33
        ? '#746f82'
        : n < 0.44
          ? '#978b93'
          : n < 0.55
            ? '#bcaea6'
            : n < 0.66
              ? '#d3bfae'
              : '#eedccb';
    },
  );
};

export function buildSatelliteMoon(world: Parameters<PlanetTheme>[0]) {
  const craters: { axis: Vector3; size: number }[] = [];
  world.sites(9, (axis) =>
    craters.push({
      axis,
      size: 0.26 + world.random() ** 2 * 0.209,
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
    6,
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
