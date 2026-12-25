import {
  BufferGeometry,
  Color,
  Float32BufferAttribute,
  Sphere,
  IcosahedronGeometry,
  Vector3,
} from 'three';
import { sampleSeededNoise } from '../generators/seededNoise';

// Reuse the same twenty faces for crowns, rocks and small details.
function unitFaces() {
  const shape = new IcosahedronGeometry(1, 0);
  const position = shape.getAttribute('position');
  const vertices = Array.from({ length: position.count }, (_, i) =>
    new Vector3().fromBufferAttribute(position, i),
  );
  shape.dispose();
  return vertices;
}
const vertices = unitFaces();

export type PlanetTheme = (relief: Relief) => void;
type Point = Vector3;
type Paint = string | Color;
export interface Layer {
  height: number;
  width: number;
  // Facet colors of the section ending at this layer.
  colors: string[];
}

// Unit-radius, non-indexed triangles keep hard edges and allow one pickable mesh.
export class Relief {
  private positions: number[] = [];
  private colors: number[] = [];
  private readonly islands: { start: number; end: number; axis: Point }[] = [];
  get vertexCount() {
    return this.positions.length / 3;
  }

  floatIsland(start: number, axis: Point) {
    this.islands.push({ start, end: this.vertexCount, axis });
  }

  private state: number;
  private maxRadiusSquared = 0;
  constructor(readonly seed: number) {
    this.state = seed >>> 0;
  }

  random(): number {
    this.state = (Math.imul(this.state, 1664525) + 1013904223) >>> 0;
    return this.state / 4294967296;
  }

  noise(p: Point, frequency: number, salt = 0): number {
    return sampleSeededNoise(
      p.x * frequency,
      p.y * frequency,
      p.z * frequency,
      this.seed + salt,
    );
  }

  triangle(a: Point, b: Point, c: Point, paint: Paint): void {
    const color = new Color(paint);
    for (const p of [a, b, c]) {
      this.maxRadiusSquared = Math.max(this.maxRadiusSquared, p.lengthSq());
      this.positions.push(p.x, p.y, p.z);
      this.colors.push(color.r, color.g, color.b);
    }
  }

  stone(center: Point, radius: number, paint: Paint, stretch = 1): void {
    const axis = center.clone().normalize();
    const transform = (v: Vector3) =>
      v
        .clone()
        .addScaledVector(axis, v.dot(axis) * (stretch - 1))
        .multiplyScalar(radius)
        .add(center);
    for (let i = 0; i < vertices.length; i += 3) {
      this.triangle(
        transform(vertices[i]!),
        transform(vertices[i + 1]!),
        transform(vertices[i + 2]!),
        paint,
      );
    }
  }

  shell(
    detail: number,
    height: (direction: Point) => number,
    paint: (direction: Point) => Paint,
  ): void {
    const sphere = new IcosahedronGeometry(1, detail);
    const positions = sphere.getAttribute('position');
    for (let i = 0; i < positions.count; i += 3) {
      const points = [0, 1, 2].map((offset) =>
        new Vector3().fromBufferAttribute(positions, i + offset).normalize(),
      );
      const center = points[0]!.clone().add(points[1]!).add(points[2]!).normalize();
      for (const p of points) p.multiplyScalar(height(p));
      this.triangle(points[0]!, points[1]!, points[2]!, paint(center));
    }
    sphere.dispose();
  }

  // Approximately even placement with a seed-specific phase and jitter.
  sites(count: number, visit: (direction: Point) => void): void {
    const phase = this.random() * Math.PI * 2;
    for (let i = 0; i < count; i++) {
      const angle = phase + i * Math.PI * (3 - Math.sqrt(5));
      const y = 1 - (2 * (i + 0.5)) / count;
      const r = Math.sqrt(1 - y * y);
      const p = new Vector3(r * Math.cos(angle), y, r * Math.sin(angle));
      visit(
        this.offset(
          p,
          this.random() * Math.PI * 2,
          (this.random() * 0.7) / Math.sqrt(count),
        ),
      );
    }
  }

  offset(p: Point, angle: number, amount: number): Point {
    return p.clone().addScaledVector(this.tangent(p, angle), amount).normalize();
  }

  private tangent(p: Point, angle: number): Point {
    const ref = Math.abs(p.y) > 0.95 ? new Vector3(1, 0, 0) : new Vector3(0, 1, 0);
    return ref.cross(p).normalize().applyAxisAngle(p, angle);
  }

  // Successive polygon rings form a tapered solid rooted below the terrain.
  spire(
    p: Point,
    base: number,
    width: number,
    sides: number,
    layers: Layer[],
    lean = 0,
  ): void {
    const phase = this.random() * Math.PI * 2;
    const slope = this.tangent(p, phase).multiplyScalar(lean).add(p);
    const origin = p.clone().multiplyScalar(base);
    const spokes = Array.from({ length: sides }, (_, i) =>
      this.tangent(p, phase + (i * Math.PI * 2) / sides),
    );
    const ring = (h: number, w: number) =>
      spokes.map((dir) =>
        origin.clone().addScaledVector(slope, h).addScaledVector(dir, w),
      );
    let lower = ring(0, width);
    for (const { height, width: nextWidth, colors } of layers) {
      const upper = ring(height, nextWidth);
      for (let i = 0; i < sides; i++) {
        const j = (i + 1) % sides;
        const paint = colors[i % colors.length]!;
        this.triangle(lower[i]!, lower[j]!, upper[i]!, paint);
        if (nextWidth > 0) this.triangle(lower[j]!, upper[j]!, upper[i]!, paint);
      }
      lower = upper;
    }
  }

  finish(radius: number): BufferGeometry {
    const geometry = new BufferGeometry();
    geometry.setAttribute('position', new Float32BufferAttribute(this.positions, 3));
    geometry.setAttribute('color', new Float32BufferAttribute(this.colors, 3));
    geometry.scale(radius, radius, radius);
    geometry.computeVertexNormals();
    geometry.boundingSphere = new Sphere(
      new Vector3(),
      Math.sqrt(this.maxRadiusSquared) * radius,
    );
    if (this.islands.length) {
      // sin(t + phase) expressed as two relative targets keeps CPU picking in sync.
      const amplitude = radius * 0.032;
      const sine = new Float32Array(this.positions.length);
      const cosine = new Float32Array(this.positions.length);
      this.islands.forEach(({ start, end, axis }, index) => {
        const phase = index * 2.4;
        const a = axis.clone().multiplyScalar(amplitude * Math.cos(phase));
        const b = axis.clone().multiplyScalar(amplitude * Math.sin(phase));
        for (let i = start; i < end; i++) {
          a.toArray(sine, 3 * i);
          b.toArray(cosine, 3 * i);
        }
      });
      geometry.morphTargetsRelative = true;
      geometry.morphAttributes.position = [
        new Float32BufferAttribute(sine, 3),
        new Float32BufferAttribute(cosine, 3),
      ];
      geometry.boundingSphere.radius += amplitude;
    }
    return geometry;
  }
}
