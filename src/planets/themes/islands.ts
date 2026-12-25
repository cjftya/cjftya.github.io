import type { PlanetTheme } from './Relief';

export const islands: PlanetTheme = (world) => {
  world.shell(
    7,
    (p) => 0.72 + 0.07 * world.noise(p, 3),
    (p) => {
      const n = world.noise(p, 2.65);
      return n < 0.33
        ? '#242762'
        : n < 0.53
          ? '#4051ad'
          : n < 0.67
            ? '#467fd5'
            : '#78daf8';
    },
  );
  world.sites(19, (p) => {
    const start = world.vertexCount;
    const s = 0.73 + world.random() * 0.43;
    const base = 0.844 + world.random() * 0.065;
    world.spire(p, base, 0.008, 7, [
      {
        height: 0.205 * s,
        width: 0.217 * s,
        colors: ['#503c84', '#8560ad', '#36295f', '#bb8fcc'],
      },
      { height: 0.247 * s, width: 0.222 * s, colors: ['#ae6bc7', '#694999'] },
      { height: 0.271 * s, width: 0.201 * s, colors: ['#abf7b9'] },
      { height: 0.282 * s, width: 0, colors: ['#58c6a4', '#7de2b2'] },
    ]);
    const top = base + 0.275 * s;
    world.spire(p, top - 0.016, 0.025, 5, [
      { height: 0.094 * s, width: 0.014, colors: ['#3e385f'] },
    ]);
    world.stone(p.clone().multiplyScalar(top + 0.122 * s), 0.074 * s, '#28a590', 1.38);
    const q = world.offset(p, world.random() * Math.PI * 2, 0.103 * s);
    world.stone(q.multiplyScalar(top + 0.052 * s), 0.049 * s, '#ffe795', 1.34);
    const rock = world.offset(p, world.random() * Math.PI * 2, 0.244);
    world.stone(rock.multiplyScalar(base + 0.128 * s), 0.043 * s, '#be9dfb', 1.47);
    world.floatIsland(start, p);
  });
};
