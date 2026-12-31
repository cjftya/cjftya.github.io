import type { Vector3 } from 'three';
import type { PlanetTheme } from './Relief';

// Jewel-like buds above a marbled lagoon. The tips use a contrasting warm palette.
export const coral: PlanetTheme = (world) => {
  const height = (p: Vector3) => 0.87 + 0.096 * world.noise(p, 4);
  world.shell(9, height, (p) => {
    const n = world.noise(p, 3.5) + 0.18 * world.noise(p, 10);
    return n < 0.38
      ? '#132449'
      : n < 0.52
        ? '#103c60'
        : n < 0.68
          ? '#096575'
          : n < 0.8
            ? '#149893'
            : '#58cdb8';
  });
  world.sites(39, (p) => {
    const base = height(p) - 0.048;
    const h = 0.17 + world.random() * 0.125;
    const w = 0.076 + world.random() * 0.029;
    const phase = world.random() * Math.PI * 2;
    world.spire(p, base, w * 1.25, 7, [
      { height: 0.064, width: w, colors: ['#32a7ad', '#36d7c8'] },
      { height: 0.087, width: w * 0.56, colors: ['#9df9db'] },
      { height: h, width: w * 0.48, colors: ['#653e94', '#362870', '#9251a7'] },
    ]);
    for (let i = 0; i < 3; i++) {
      const axis = world.offset(p, phase + (i * 2 * Math.PI) / 3, w * 0.46);
      world.stone(
        axis.multiplyScalar(base + h + 0.022),
        w * 0.68,
        ['#e24d91', '#9c49a2', '#ff81a5'][i]!,
        1.1,
      );
    }
    world.stone(
      p.clone().multiplyScalar(base + h + w * 0.83),
      w * 0.39,
      '#ffd1bd',
      0.7,
    );
  });
  world.sites(112, (p) => {
    world.stone(
      p.clone().multiplyScalar(height(p) - 0.006),
      0.022 + world.random() * 0.039,
      '#55dfc3',
      0.75,
    );
  });
};
