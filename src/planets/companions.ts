import { Color, Group, MathUtils, Mesh, MeshStandardMaterial } from 'three';
import type { PlanetSettings } from '../data/Project';
import { Relief } from './themes/Relief';
import { buildSatelliteMoon } from './themes/moon';

export function createSatellite({ shape, seed, surface }: PlanetSettings) {
  const orbit = new Group();
  const relief = new Relief(seed + 361);
  buildSatelliteMoon(relief);
  relief.sites(14, (p) =>
    relief.stone(p.multiplyScalar(0.976), 0.055 + 0.065 * relief.random(), '#988e95'),
  );
  const geometry = relief.finish(shape.radius * 0.124);
  // The moon is tidally locked. Local -X always faces the parent planet.
  const position = geometry.getAttribute('position');
  const colors = geometry.getAttribute('color');
  const bounce = new Color(surface.baseColor);
  for (let i = 0; i < position.count; i++) {
    const strength = 0.42 * Math.max(0, -position.getX(i) / (shape.radius * 0.124));
    const color = new Color().fromBufferAttribute(colors, i).lerp(bounce, strength);
    colors.setXYZ(i, color.r, color.g, color.b);
  }
  const satellite = new Mesh(
    geometry,
    new MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.94,
      emissive: '#48465c',
    }),
  );
  satellite.position.x = shape.radius * (1.65 + (seed % 3) * 0.12);
  orbit.rotation.z = MathUtils.degToRad(((seed % 31) - 15) * 0.8);
  orbit.add(satellite);
  return orbit;
}

export function createClouds({ shape, seed }: PlanetSettings) {
  const relief = new Relief(seed + 743);
  relief.sites(7, (p) => {
    const size = 0.105 + 0.04 * relief.random();
    for (let i = -1; i <= 1; i++) {
      const center = relief.offset(p, 0, i * 0.086).multiplyScalar(1.3);
      relief.stone(
        center,
        i === 0 ? size : size * 0.74,
        i === 0 ? '#f4ffff' : '#ceebff',
        0.58,
      );
    }
  });
  return new Mesh(
    relief.finish(shape.radius),
    new MeshStandardMaterial({
      vertexColors: true,
      roughness: 1,
      emissive: '#96a5be',
    }),
  );
}
