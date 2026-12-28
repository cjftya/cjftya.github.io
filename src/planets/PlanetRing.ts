import {
  Color,
  DoubleSide,
  Group,
  IcosahedronGeometry,
  InstancedMesh,
  MathUtils,
  Mesh,
  Object3D,
  OctahedronGeometry,
  RingGeometry,
  ShaderMaterial,
} from 'three';
import type { PlanetSettings, ThemeId } from '../data/Project';

interface Style {
  tint: string;
  stretch: number;
  speed: number;
  wave?: number;
  rocky?: boolean;
}
const styles: Partial<Record<ThemeId, Style>> = {
  crystal: { tint: '#a274ff', stretch: 2.3, speed: 0.13 },
  ice: { tint: '#58dbff', stretch: 1.65, speed: 0.09 },
  xmas: { tint: '#b4a6ee', stretch: 1.35, speed: 0.075, wave: 0.022 },
  lava: { tint: '#ff5826', stretch: 1.1, speed: 0.17, rocky: true },
  desert: { tint: '#ffb75c', stretch: 1.35, speed: 0.11, rocky: true },
  storage: { tint: '#51e6c2', stretch: 1.85, speed: 0.1 },
  islands: { tint: '#31cdec', stretch: 1.7, speed: 0.14, wave: 0.065 },
};

export class PlanetRing extends Group {
  readonly outerRadius: number;
  private readonly time = { value: 0 };

  constructor(settings: PlanetSettings, inner: number) {
    super();
    const { ring, theme, shape } = settings;
    const style: Style = (theme && styles[theme]) ?? {
      tint: ring.color,
      stretch: 1,
      speed: 0.12,
      rocky: true,
    };
    this.outerRadius = inner + ring.width;
    this.rotation.x = Math.PI / 2 + MathUtils.degToRad(ring.tilt);
    const tint = new Color(style.tint);
    const base = new Color(ring.color);
    const uniforms = {
      uInner: { value: inner },
      uWidth: { value: ring.width },
      uRadius: { value: shape.radius },
      uTime: this.time,
      uWave: { value: style.wave ?? 0 },
      uSpeed: { value: style.speed },
      uTint: { value: tint },
      uBase: { value: base },
    };
    const bands = new ShaderMaterial({
      uniforms,
      side: DoubleSide,
      transparent: true,
      depthWrite: false,
      vertexShader: ringVertex,
      fragmentShader: ringFragment,
    });
    bands.forceSinglePass = true;
    this.add(new Mesh(new RingGeometry(inner, this.outerRadius, 96), bands));

    // One static batch. The vertex shader handles drift and tumbling.
    const shards = new InstancedMesh(
      style.rocky ? new IcosahedronGeometry() : new OctahedronGeometry(),
      new ShaderMaterial({
        uniforms,
        vertexShader: ringVertex,
        fragmentShader: ringFragment,
      }),
      160,
    );
    let seed = settings.seed;
    const random = () => {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      return seed / 4294967296;
    };
    const pose = new Object3D();
    for (let i = 0; i < shards.count; i++) {
      const angle = ((i + random()) * 2 * Math.PI) / shards.count;
      const lane = i % 4 === 0 ? 0.81 : i % 4 === 1 ? 0.18 : 0.47;
      const radius = inner + ring.width * (lane + (random() - 0.5) * 0.16);
      const size =
        Math.min(ring.width * 0.159, shape.radius * 0.04) *
        (0.24 + 0.76 * random() ** 2);
      pose.position.set(
        radius * Math.cos(angle),
        radius * Math.sin(angle),
        (random() - 0.5) * ring.width * 0.24,
      );
      pose.rotation.set(random() * 2, random() * 0.8, angle + random() * 1.5);
      pose.scale.set(
        size * 0.84,
        Math.min(size * style.stretch, ring.width * 0.26),
        size * 0.76,
      );
      pose.updateMatrix();
      shards.setMatrixAt(i, pose.matrix);
      const color = tint.clone().lerp(base, random() * 0.68);
      if (theme === 'lava') color.set(random() < 0.32 ? '#ff7a2e' : '#63374a');
      shards.setColorAt(i, color.lerp(new Color('#fff8e7'), random() ** 6 * 0.65));
    }
    this.add(shards);
  }

  update(seconds: number) {
    this.time.value = seconds;
  }
}

const ringVertex = /* glsl */ `
  uniform float uInner,uWidth,uTime,uSpeed;
  varying vec3 vOffset,vSun,vColor,vEye;
  varying vec2 vDisk;
  mat2 turn(float a){
    float c=cos(a),s=sin(a);
    return mat2(c,s,-s,c);
  }
  void main(){
    vec3 p=position;
    vColor=vec3(1.);
    #ifdef USE_INSTANCING
      vec3 center=instanceMatrix[3].xyz;
      float lane=(length(center.xy)-uInner)/uWidth;
      p.xz=turn(uTime*(.24+lane*.35))*p.xz;
      p=mat3(instanceMatrix)*p+center;
      p.xy=turn(uSpeed*uTime*(1.45-.76*lane))*p.xy;
      vColor=instanceColor;
    #endif
    vDisk=p.xy;
    // Cancel the common selection scale so shadow distances stay in local units.
    float scale=length(modelMatrix[0].xyz);
    vOffset=mat3(modelMatrix)*p/scale;
    vEye=(cameraPosition-modelMatrix[3].xyz)/scale;
    vSun=-modelMatrix[3].xyz/scale;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
  }
`;
const ringFragment = /* glsl */ `
  uniform float uInner,uWidth,uTime,uWave,uRadius;
  uniform vec3 uTint,uBase;
  varying vec3 vOffset,vSun,vColor,vEye;
  varying vec2 vDisk;
  void main(){
    vec3 light=normalize(vSun-vOffset);
    float behind=max(0.,-dot(vOffset,light));
    float clearance=length(vOffset+behind*light)/uRadius;
    // The penumbra widens with distance behind the body.
    float edge=max(.035+.065*behind/length(vSun),min(.12,.5*fwidth(clearance)));
    float sun=smoothstep(1.-edge,1.+edge,clearance);
    float day=.5+.5*dot(normalize(vOffset),light);
    float energy=.17+sun*(.53+.69*day);
    #ifdef USE_INSTANCING
      vec3 normal=normalize(cross(dFdx(vOffset),dFdy(vOffset)));
      float facet=.52+1.3*max(0.,dot(normal,light));
      vec3 halfVector=normalize(light+normalize(vEye-vOffset));
      float glint=pow(max(0.,dot(normal,halfVector)),16.);
      gl_FragColor=vec4(energy*(vColor*facet+glint),1.);
    #else
      float x=(length(vDisk)-uInner)/uWidth;
      if(uWave>0.) x+=uWave*sin(6.*atan(vDisk.y,vDisk.x)-uTime*.45);
      float aa=clamp(fwidth(x),.008,.25);
      vec4 d=abs(x-vec4(.14,.42,.67,.86));
      vec4 w=vec4(.062,.154,.024,.074);
      vec4 bands=1.-smoothstep(w-aa,w+aa,d);
      float alpha=dot(bands,vec4(.66,.67,.94,.35));
      vec3 color=mix(uTint,uBase,.12+.82*bands.z+.47*bands.x);
      gl_FragColor=vec4(color*energy,alpha);
    #endif
    #include <colorspace_fragment>
  }
`;
