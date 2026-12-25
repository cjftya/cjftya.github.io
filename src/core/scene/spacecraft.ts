import {
  BufferAttribute,
  Color,
  Mesh,
  MeshBasicMaterial,
  type BufferGeometry,
} from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

// Bake panel colors and facet shading once. The star's light ends before the backdrop.
export function spacecraft(parts: [BufferGeometry, string][]) {
  const tint = new Color();
  const geometries = parts.map(([geometry, paint]) => {
    const normals = geometry.getAttribute('normal');
    const colors = new Float32Array(normals.count * 3);
    for (let i = 0; i < normals.count; i++) {
      const key = 0.78 + 0.24 * normals.getY(i) - 0.17 * normals.getX(i);
      tint
        .set(paint)
        .multiplyScalar(key)
        .toArray(colors, i * 3);
    }
    geometry.setAttribute('color', new BufferAttribute(colors, 3));
    return geometry;
  });
  const merged = mergeGeometries(geometries);
  geometries.forEach((g) => g.dispose());
  if (!merged) throw Error('Incompatible spacecraft geometry');
  return new Mesh(
    merged,
    new MeshBasicMaterial({ vertexColors: true, toneMapped: false }),
  );
}
