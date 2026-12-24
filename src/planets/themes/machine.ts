import type { PlanetTheme } from './Relief';

export const machine: PlanetTheme = (world) => {
  world.shell(
    5,
    (p) => 0.862 + 0.048 * world.noise(p, 3),
    (p) => (world.noise(p, 3) > 0.56 ? '#237183' : '#16233a'),
  );
  world.sites(92, (p) => {
    const h = 0.14 + world.random() * 0.148;
    const copper = world.random() < 0.35;
    const face = copper ? '#fbb85f' : '#647e95';
    const trim = copper ? '#ffe39b' : '#76f9f6';
    world.spire(p, 0.77, 0.169, 6, [
      { height: h - 0.053, width: 0.17, colors: ['#2a3856', '#3b4963'] },
      { height: h - 0.038, width: 0.17, colors: [trim] },
      { height: h, width: 0.169, colors: ['#39435a'] },
      { height: h + 0.026, width: 0.135, colors: [face] },
      { height: h + 0.026, width: 0.082, colors: [face] },
      { height: h + 0.02, width: 0, colors: [copper ? '#9c5527' : '#273650'] },
    ]);
    if (world.random() < 0.23) {
      world.spire(p, 0.78 + h, 0.069, 4, [
        { height: 0.156, width: 0.065, colors: ['#354863', '#916543'] },
        { height: 0.195, width: 0.064, colors: [trim] },
        { height: 0.21, width: 0, colors: ['#e5faff'] },
      ]);
    }
  });
};
