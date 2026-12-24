import {
  BufferGeometry,
  Color,
  DoubleSide,
  Float32BufferAttribute,
  Group,
  Mesh,
  ShaderMaterial,
  type Vector3,
} from 'three';

// Each independently moving layer is a single mesh. Motion is evaluated on
// the GPU, including the arches that sink below the photosphere at rest.
export class FacetLayer {
  private readonly positions: number[] = [];
  private readonly colors: number[] = [];
  private readonly motion: number[] = [];
  phase = 0;
  lift = 0;
  triangle(a: Vector3, b: Vector3, c: Vector3, paint: Color | string) {
    const color = new Color(paint);
    for (const point of [a, b, c]) {
      this.positions.push(point.x, point.y, point.z);
      this.colors.push(color.r, color.g, color.b);
      this.motion.push(this.phase, this.lift);
    }
  }

  build(time: { value: number }) {
    const geometry = new BufferGeometry();
    geometry.setAttribute('position', new Float32BufferAttribute(this.positions, 3));
    geometry.setAttribute('color', new Float32BufferAttribute(this.colors, 3));
    geometry.setAttribute('motion', new Float32BufferAttribute(this.motion, 2));
    const material = new ShaderMaterial({
      side: DoubleSide,
      vertexColors: true,
      uniforms: { uTime: time },
      vertexShader: /* glsl */ `
     uniform float uTime;
     attribute vec2 motion;
     varying vec3 radiance;
     void main(){
       float wave = 0.5 + 0.5 * sin(uTime * 1.15 + motion.x);
       float rise = smoothstep(0.06,0.94,wave);
       vec3 point = position * (1.0 - motion.y * (1.0 - rise));
       radiance = color * (0.86 + 0.24*wave);
       gl_Position = projectionMatrix * modelViewMatrix * vec4(point,1.0);
     }
   `,
      fragmentShader: /* glsl */ `
     varying vec3 radiance;
     void main(){
       gl_FragColor = vec4(radiance,1.0);
       #include <colorspace_fragment>
     }
   `,
    });
    return new Mesh(geometry, material);
  }
}

export class StarLayers {
  readonly object = new Group();
  private readonly time = { value: 0 };
  private readonly layers: {
    mesh: Mesh<BufferGeometry, ShaderMaterial>;
    speed: number;
  }[] = [];
  constructor(readonly coreScale: number) {}
  add(layer: FacetLayer, speed: number, tilt: number) {
    const mesh = layer.build(this.time);
    mesh.rotation.order = 'ZXY';
    mesh.rotation.z = tilt;
    this.object.add(mesh);
    this.layers.push({ mesh, speed });
  }
  update(elapsed: number) {
    this.time.value = elapsed;
    for (const { mesh, speed } of this.layers) mesh.rotation.y = elapsed * speed;
  }
  dispose() {
    this.object.removeFromParent();
    for (const { mesh } of this.layers) {
      mesh.geometry.dispose();
      mesh.material.dispose();
    }
    this.layers.length = 0;
    this.object.clear();
  }
}
