import { IcosahedronGeometry, Vector3 } from 'three';
import type { PlanetTheme } from './Relief';

// The dual of the triangular sphere gives each ice floe a shared boundary
// with its neighbours. Recessing the edges exposes the ocean between them.
function floes() {
  const sphere = new IcosahedronGeometry(1, 3);
  const position = sphere.getAttribute('position');
  const cells = new Map<string, { center: Vector3; corners: Vector3[] }>();
  for (let i = 0; i < position.count; i += 3) {
    const vertices = [0, 1, 2].map((k) =>
      new Vector3().fromBufferAttribute(position, i + k),
    );
    const corner = new Vector3();
    for (const v of vertices) corner.add(v);
    corner.normalize();
    for (const v of vertices) {
      const key = v.toArray().join(',');
      let cell = cells.get(key);
      if (!cell) {
        cell = { center: v.normalize(), corners: [] };
        cells.set(key, cell);
      }
      cell.corners.push(corner);
    }
  }
  sphere.dispose();
  return cells.values();
}
export const ice: PlanetTheme = (world) => {
  world.shell(
    6,
    () => 0.918,
    (p) => (world.noise(p, 3) > 0.5 ? '#145fc0' : '#113985'),
  );
  for (const { center, corners } of floes()) {
    const n = world.noise(center, 2.3);
    if (n < 0.31) continue;
    const x = corners[0]!.clone().sub(center).normalize();
    const y = center.clone().cross(x);
    const angle = (v: Vector3) => Math.atan2(v.dot(y), v.dot(x) - center.dot(x));
    corners.sort((a, b) => angle(a) - angle(b));
    const gap = 0.035 + world.random() * 0.095;
    const altitude = 0.969 + (n - 0.31) * 0.24;
    const rim = corners.map((v) =>
      v.clone().lerp(center, gap).normalize().multiplyScalar(altitude),
    );
    const peak = center.clone().multiplyScalar(altitude + Math.max(0, n - 0.51) * 0.49);
    const cap = n > 0.56 ? '#eaffff' : n > 0.45 ? '#a8ebff' : '#65c8f5';
    for (let i = 0; i < rim.length; i++) {
      const a = rim[i]!,
        b = rim[(i + 1) % rim.length]!;
      const c = a.clone().setLength(0.9),
        d = b.clone().setLength(0.9);
      world.triangle(a, b, peak, i % 3 === 0 ? '#bdeaff' : cap);
      world.triangle(c, d, a, '#2374dc');
      world.triangle(d, b, a, '#47c9fe');
    }
  }
};
