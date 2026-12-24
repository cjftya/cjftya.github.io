import type { PlanetTheme } from './Relief';

export const blossom: PlanetTheme = (world) => {
  world.shell(
    7,
    (p) => 0.878 + 0.075 * world.noise(p, 3),
    (p) => {
      const n = world.noise(p, 2.6);
      return n < 0.37
        ? '#347e9b'
        : n < 0.42
          ? '#8bdcca'
          : n < 0.54
            ? '#efb5ab'
            : '#67a88f';
    },
  );
  world.sites(28, (p) => {
    const s = 0.76 + world.random() * 0.4;
    const h = 0.243 * s;
    const phase = world.random() * Math.PI * 2;
    const wood = ['#61334e', '#863d54', '#432e48'];
    world.spire(p, 0.83, 0.052 * s, 6, [
      { height: h + 0.068, width: 0.026, colors: wood },
    ]);
    for (let i = 0; i < 3; i++) {
      const q = world.offset(p, phase + (i * Math.PI * 2) / 3, 0.095 * s);
      const center = q.clone().multiplyScalar(0.89 + h + world.random() * 0.044);
      world.stone(
        q
          .clone()
          .lerp(p, 0.46)
          .multiplyScalar(0.87 + h * 0.7),
        0.063 * s,
        wood[i]!,
        1.33,
      );
      world.stone(center, 0.141 * s, ['#e9669a', '#ff9bb4', '#ffbdd5'][i]!, 0.84);
    }
    world.stone(p.clone().multiplyScalar(0.98 + h), 0.148 * s, '#ffe0df', 0.79);
  });
  world.sites(72, (p) =>
    world.stone(
      p.multiplyScalar(1.14 + world.random() * 0.23),
      0.018 + world.random() * 0.013,
      '#ffc2e4',
      0.4,
    ),
  );
};
