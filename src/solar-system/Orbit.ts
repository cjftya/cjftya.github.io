import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  Color,
  DynamicDrawUsage,
  Group,
  ShaderMaterial,
  LineLoop,
  MathUtils,
  Points,
  PointsMaterial,
  Vector3,
} from 'three';
import type { OrbitSettings } from '../data/Project';

export class Orbit {
  readonly object = new Group();

  private readonly geometry: BufferGeometry;
  private readonly material: ShaderMaterial;
  private readonly flowGeometry = new BufferGeometry();
  private readonly flowMaterial: PointsMaterial;
  private readonly flowPosition = new Float32Array(3);
  private readonly radius: number;
  private readonly flowSpeed: number;
  private flowAngle = 0;
  private readonly baseColor = new Color('#55607a');
  private readonly highlightColor: Color;
  private readonly lineColor = this.baseColor.clone();
  private readonly alpha = { value: 0.3 };
  private readonly angle = { value: 0 };
  private readonly trail = { value: 0 };

  constructor(
    settings: OrbitSettings,
    highlightColor: string,
    private readonly satellite = false,
    private readonly reducedMotion = false,
  ) {
    const segments = 192;
    const points: Vector3[] = [];

    for (let index = 0; index < segments; index += 1) {
      const angle = (index / segments) * Math.PI * 2;
      points.push(
        new Vector3(
          Math.cos(angle) * settings.radius,
          0,
          Math.sin(angle) * settings.radius,
        ),
      );
    }

    this.geometry = new BufferGeometry().setFromPoints(points);
    this.radius = settings.radius;
    this.flowSpeed = 0.19 + settings.speed * 1.8;
    this.flowAngle = MathUtils.degToRad(settings.startAngle);
    this.highlightColor = new Color(highlightColor).lerp(new Color('#ffffff'), 0.28);
    this.angle.value = this.flowAngle;
    // Depth fade, dashes and the short wake share the orbit's existing draw call.
    this.material = new ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: {
        tint: { value: this.lineColor },
        accent: { value: this.highlightColor },
        alpha: this.alpha,
        angle: this.angle,
        trail: this.trail,
        satellite: { value: satellite },
        direction: { value: Math.sign(settings.speed) },
      },
      vertexShader: `
        varying vec2 radial;
        varying float depth;
        void main(){
          radial=position.xz;
          vec4 view=modelViewMatrix*vec4(position,1.);
          depth=-view.z;
          gl_Position=projectionMatrix*view;
        }`,
      fragmentShader: `
        uniform vec3 tint,accent;
        uniform float alpha,angle,trail,direction;
        uniform bool satellite;
        varying vec2 radial;
        varying float depth;
        void main(){
          float phase=atan(-radial.y,radial.x);
          float behind=mod((angle-phase)*direction,6.2831853);
          float glow=trail*(1.-smoothstep(0.,satellite?0.78:0.34,behind));
          float mask=satellite?smoothstep(-0.55,0.05,cos(phase*24.)):1.;
          float fade=mix(1.,0.48,smoothstep(6.,46.,depth));
          gl_FragColor=vec4(mix(tint,accent,glow),mix(alpha*mask,0.82,glow)*fade);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
    });
    this.flowGeometry.setAttribute(
      'position',
      new BufferAttribute(this.flowPosition, 3).setUsage(DynamicDrawUsage),
    );
    this.flowMaterial = new PointsMaterial({
      color: this.highlightColor,
      size: 0.095,
      sizeAttenuation: true,
      transparent: true,
      opacity: 0.22,
      depthWrite: false,
      blending: AdditiveBlending,
    });
    this.flowGeometry.setDrawRange(0, reducedMotion ? 0 : 1);
    this.object.rotation.z = MathUtils.degToRad(settings.inclination);
    const flow = new Points(this.flowGeometry, this.flowMaterial);
    flow.frustumCulled = false;
    this.object.add(new LineLoop(this.geometry, this.material), flow);
  }

  update(
    deltaSeconds: number,
    selected: boolean,
    hovered: boolean,
    angle: number,
    muted: boolean,
  ): void {
    const highlighted = selected || hovered;
    const targetOpacity = selected
      ? 0.82
      : hovered
        ? 0.62
        : muted
          ? 0.13
          : this.satellite
            ? 0.52
            : 0.34;
    this.angle.value = angle;
    this.trail.value = this.reducedMotion
      ? 0
      : highlighted
        ? 0.88
        : muted
          ? 0.08
          : 0.46;
    const colorMix = 1 - Math.exp(-deltaSeconds * 9);
    this.flowAngle += this.flowSpeed * deltaSeconds;
    this.flowPosition[0] = Math.cos(this.flowAngle) * this.radius;
    this.flowPosition[1] = 0;
    this.flowPosition[2] = Math.sin(this.flowAngle) * this.radius;
    this.flowGeometry.getAttribute('position').needsUpdate = true;

    this.alpha.value = MathUtils.damp(this.alpha.value, targetOpacity, 9, deltaSeconds);
    this.lineColor.lerp(
      highlighted || this.satellite ? this.highlightColor : this.baseColor,
      colorMix,
    );
    this.flowMaterial.opacity = MathUtils.damp(
      this.flowMaterial.opacity,
      selected ? 0.92 : hovered ? 0.58 : muted ? 0.08 : 0.22,
      8,
      deltaSeconds,
    );
  }

  dispose(): void {
    this.geometry.dispose();
    this.material.dispose();
    this.flowGeometry.dispose();
    this.flowMaterial.dispose();
  }
}
