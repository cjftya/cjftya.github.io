import type { PlanetTheme } from './Relief';

const amethyst = ['#9850eb', '#5146b0', '#8a5bdc', '#d598ff', '#7443d2', '#ac77fe'];
const prism = ['#bdefff', '#f6c8ff', '#b7a1ff', '#ffe2ff', '#deb0ff', '#9fffff'];
const fluorite = ['#41bbdf', '#5370d5', '#64edea', '#7fb3ff', '#52cfed', '#52a0f2'];

export const crystal: PlanetTheme = (world) => {
  world.shell(
    5,
    (p) => 0.88 + world.noise(p, 5) * 0.105,
    (p) => {
      const n = world.noise(p, 2.7);
      return n < 0.32
        ? '#28204c'
        : n < 0.48
          ? '#30205d'
          : n < 0.63
            ? '#63429d'
            : '#8f50be';
    },
  );
  world.sites(23, (p) => {
    const height = 0.32 + world.random() * 0.165;
    const phase = world.random() * Math.PI * 2;
    for (let i = 0; i < 5; i++) {
      const center = i === 0;
      const q = center ? p : world.offset(p, phase + (i * Math.PI) / 2, 0.165);
      const h = center ? height : height * (0.53 + world.random() * 0.29);
      const w = center ? 0.114 : 0.073;
      world.spire(
        q,
        0.84,
        w,
        6,
        [
          { height: h * 0.69, width: w * 0.84, colors: i === 2 ? fluorite : amethyst },
          { height: h, width: 0, colors: prism },
        ],
        center ? 0.24 : 0.32,
      );
    }
  });
  world.sites(37, (p) =>
    world.spire(p, 0.85, 0.047, 4, [
      { height: 0.17, width: 0, colors: ['#ffcd85', '#ffeebb', '#e49075'] },
    ]),
  );
};
