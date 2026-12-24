import type { PlanetTheme } from './Relief';

export const mushroom: PlanetTheme = (world) => {
  world.shell(
    6,
    (p) => 0.865 + 0.105 * world.noise(p, 4),
    (p) => {
      const n = world.noise(p, 2.8);
      return n < 0.35
        ? '#182445'
        : n < 0.53
          ? '#393273'
          : n < 0.66
            ? '#285474'
            : '#177c80';
    },
  );
  world.sites(33, (p) => {
    const s = 0.55 + world.random() * 0.65;
    const h = 0.205 * s;
    const palette =
      world.random() < 0.35
        ? ['#5151ea', '#8483ff', '#45e6f3']
        : ['#ae2367', '#ff4578', '#ff9f8c'];
    world.spire(p, 0.84, 0.059 * s, 7, [
      { height: 0.09 + h, width: 0.034 * s, colors: ['#ffe7c6', '#e7adcf', '#fff5cd'] },
    ]);
    const base = 0.91 + h;
    world.spire(p, base, 0.02 * s, 9, [
      { height: 0.012 * s, width: 0.163 * s, colors: ['#fff0b5', '#ffbda3'] },
      { height: 0.062 * s, width: 0.147 * s, colors: [palette[0]!, palette[1]!] },
      { height: 0.137 * s, width: 0.074 * s, colors: [palette[1]!, palette[2]!] },
      { height: 0.147 * s, width: 0, colors: [palette[2]!] },
    ]);
    for (let i = 0; i < 5; i++) {
      const spot = world.offset(
        p,
        (2 * Math.PI * i) / 5,
        (0.092 * s) / (base + 0.107 * s),
      );
      world.stone(spot.multiplyScalar(base + 0.112 * s), 0.022 * s, '#fffad8', 0.65);
    }
  });
  world.sites(65, (p) => world.stone(p.multiplyScalar(0.935), 0.038, '#5efbe3', 1.55));
};
