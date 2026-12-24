import type { Vector3 } from 'three';
import type { PlanetTheme } from './Relief';

export const desert: PlanetTheme = (world) => {
  const dunes = (p: Vector3) => Math.sin(16 * p.y + 7 * world.noise(p, 1.9) + 3 * p.x);
  world.shell(
    8,
    (p) => 0.94 + 0.036 * dunes(p),
    (p) => {
      const stripe = dunes(p);
      return stripe < -0.64
        ? '#c06739'
        : stripe < 0
          ? '#e88942'
          : stripe < 0.68
            ? '#ffbd61'
            : '#ffd68e';
    },
  );
  world.sites(12, (p) => {
    const s = 0.73 + world.random() * 0.47;
    world.spire(p, 0.82, 0.36 * s, 4, [
      { height: 0.138, width: 0.278 * s, colors: ['#974530', '#c27538'] },
      { height: 0.155, width: 0.256 * s, colors: ['#ffe7a8'] },
      {
        height: 0.14 + 0.238 * s,
        width: 0.059 * s,
        colors: ['#ffca63', '#ffeb99', '#a95629', '#ffc35e'],
      },
      { height: 0.15 + 0.238 * s, width: 0.056 * s, colors: ['#703646'] },
      { height: 0.215 + 0.238 * s, width: 0, colors: ['#ffed8e', '#fffadc'] },
    ]);
    const q = world.offset(p, world.random() * Math.PI * 2, 0.37);
    world.spire(q, 0.86, 0.052, 4, [
      { height: 0.25, width: 0.039, colors: ['#894530', '#ae6c41'] },
      { height: 0.265, width: 0.04, colors: ['#55e4d4'] },
      { height: 0.326, width: 0, colors: ['#ffd278'] },
    ]);
  });
};
