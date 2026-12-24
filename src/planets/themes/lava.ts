import type { Vector3 } from 'three';
import type { PlanetTheme } from './Relief';

export const lava: PlanetTheme = (world) => {
  const crust = (p: Vector3) =>
    Math.abs(world.noise(p, 3.1) + 0.13 * world.noise(p, 7) - 0.55);
  world.shell(
    13,
    (p) => 0.898 + Math.min(crust(p) * 0.77, 0.107),
    (p) => {
      const n = crust(p);
      if (n < 0.017) return '#ffdf59';
      if (n < 0.039) return '#ff6019';
      if (n < 0.066) return '#bb2425';
      return n > 0.19 ? '#35263f' : '#5e303e';
    },
  );
  world.sites(13, (p) => {
    const s = 0.69 + world.random() * 0.47;
    world.spire(p, 0.85, 0.32 * s, 9, [
      { height: 0.29 * s, width: 0.154 * s, colors: ['#2b2439', '#532938', '#843139'] },
      { height: 0.36 * s, width: 0.123 * s, colors: ['#aa292e', '#62283e'] },
      { height: 0.365 * s, width: 0.095 * s, colors: ['#ff721c'] },
      { height: 0.31 * s, width: 0, colors: ['#ffcb39', '#ff8d14'] },
    ]);
    for (let i = 0; i < 3; i++) {
      const q = world.offset(p, i * 2, 0.09 * world.random());
      world.stone(
        q.multiplyScalar(0.89 + (0.39 + i * 0.05) * s),
        0.028 - i * 0.005,
        i === 0 ? '#ff5321' : '#ffdf65',
        1.4,
      );
    }
  });
};
