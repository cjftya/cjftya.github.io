import type { Vector3 } from 'three';
import type { PlanetTheme } from './Relief';

export const forest: PlanetTheme = (world) => {
  const land = (p: Vector3) =>
    world.noise(p, 2.25) * 0.8 + world.noise(p, 5.1, 93) * 0.2;
  const height = (p: Vector3) => 0.93 + Math.max(0, land(p) - 0.45) * 0.37;
  world.shell(10, height, (p) => {
    const n = land(p);
    if (n < 0.37) return '#166a92';
    if (n < 0.435) return '#20b8ba';
    if (n < 0.47) return '#8ce6cf';
    if (n < 0.495) return '#f6d991';
    if (n < 0.58) return '#9ecd51';
    return '#5dba67';
  });
  world.sites(30, (p) => {
    if (land(p) < 0.59) return;
    const h = 0.24 + world.random() * 0.095;
    world.spire(
      p,
      height(p) - 0.09,
      0.22,
      6,
      [
        {
          height: h * 0.68,
          width: 0.078,
          colors: ['#566876', '#868786', '#758c87', '#426a68'],
        },
        { height: h, width: 0, colors: ['#ffeeda', '#defaff', '#b6d9ee'] },
      ],
      0.15,
    );
  });
  world.sites(185, (p) => {
    const n = land(p);
    if (n < 0.51 || n > 0.69) return;
    const base = height(p) - 0.037;
    const size = 0.7 + world.random() * 0.55;
    const autumn = world.random() < 0.12;
    world.spire(p, base, 0.019, 5, [
      { height: 0.1, width: 0.014, colors: ['#754535'] },
    ]);
    for (let i = 0; i < 3; i++) {
      const start = base + 0.065 + i * 0.053 * size;
      const w = (0.078 - i * 0.014) * size;
      const color = autumn
        ? ['#cf5528', '#ff932d', '#ffca4d']
        : ['#105652', '#168163', '#58b85c'];
      world.spire(p, start - 0.03, w * 0.22, 6, [
        { height: 0.03, width: w, colors: ['#19453c'] },
        { height: 0.03 + 0.115 * size, width: 0, colors: [color[i]!] },
      ]);
    }
  });
};
