import { Vector3 } from 'three';
import type { PlanetTheme } from './Relief';

// Stacked drive bays follow latitude bands. Leave dark seams for the bus lines.
export const storage: PlanetTheme = (world) => {
  world.shell(
    8,
    () => 0.92,
    (p) => (world.noise(p, 4) > 0.62 ? '#276762' : '#11243b'),
  );
  const phase = world.random() * Math.PI * 2;
  for (let row = -3; row <= 3; row++) {
    const latitude = (row * Math.PI) / 7;
    const count = Math.round(15 * Math.cos(latitude));
    for (let i = 0; i < count; i++) {
      const angle = phase + (2 * Math.PI * i) / count;
      const axis = new Vector3(Math.cos(angle), 0, Math.sin(angle));
      const east = new Vector3(-axis.z, 0, axis.x);
      const north = new Vector3(0, 1, 0)
        .multiplyScalar(Math.cos(latitude))
        .addScaledVector(axis, -Math.sin(latitude));
      axis.multiplyScalar(Math.cos(latitude)).setY(Math.sin(latitude));
      const point = (x: number, y: number, z: number) =>
        axis
          .clone()
          .multiplyScalar(z)
          .addScaledVector(east, x)
          .addScaledVector(north, y);
      const height = 0.968 + 0.113 * world.random();
      const panel = world.random() < 0.22 ? '#478e87' : '#657d96';
      const quad = (a: Vector3, b: Vector3, c: Vector3, d: Vector3, color: string) => {
        world.triangle(a, b, c, color);
        world.triangle(a, c, d, color);
      };
      const corners = (w: number, z: number) => [
        point(-w, w, z),
        point(w, w, z),
        point(w, -w, z),
        point(-w, -w, z),
      ];
      let lower = corners(0.164, 0.86);
      for (const [w, z, color] of [
        [0.164, height - 0.044, '#1a3349'],
        [0.164, height - 0.032, '#46edbd'],
        [0.146, height, panel],
      ] as const) {
        const upper = corners(w, z);
        for (let k = 0; k < 4; k++) {
          const j = (k + 1) % 4;
          quad(lower[k]!, lower[j]!, upper[j]!, upper[k]!, color);
        }
        lower = upper;
      }
      quad(lower[0]!, lower[1]!, lower[2]!, lower[3]!, '#354a61');
      for (const y of [-0.065, 0.065]) {
        const z = height + 0.002;
        quad(
          point(-0.12, y + 0.03, z),
          point(0.055, y + 0.03, z),
          point(0.055, y - 0.03, z),
          point(-0.12, y - 0.03, z),
          '#0e1c31',
        );
        world.stone(
          point(0.098, y, z),
          0.029,
          world.random() < 0.18 ? '#ffaf54' : '#7bffe0',
          0.55,
        );
      }
    }
  }
};
