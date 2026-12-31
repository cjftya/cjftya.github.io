import { AdditiveBlending, BackSide, Color, ShaderMaterial } from 'three';
import type { PlanetSettings, ThemeId } from '../data/Project';

const atmosphereColors = {
  crystal: '#ba92ff',
  coral: '#42dccf',
  forest: '#68ffca',
  ice: '#79dcff',
  xmas: '#bdadff',
  blossom: '#ff9dc5',
  lava: '#ff782b',
  desert: '#ffc45a',
  storage: '#57f4ca',
  mushroom: '#e174ff',
  machine: '#4bf2ef',
  islands: '#7bcaff',
  moon: '#c5cde5',
} satisfies Record<ThemeId, string>;

export class AtmosphereMaterial extends ShaderMaterial {
  readonly strength = { value: 0 };

  constructor(planet: PlanetSettings) {
    super({
      transparent: true,
      depthWrite: false,
      side: BackSide,
      blending: AdditiveBlending,
      toneMapped: false,
      vertexShader: /* glsl */ `
        varying vec3 vOffset;
        varying vec3 vViewPosition;
        varying vec3 vSun;
        varying float vRadius;
        void main() {
          vOffset = mat3(modelViewMatrix) * position;
          vViewPosition = modelViewMatrix[3].xyz + vOffset;
          vRadius = length(vOffset);
          // The star is at the world origin. Include the parent's orbit for moons.
          vec3 towardSun = -modelMatrix[3].xyz;
          vSun = mat3(viewMatrix) * towardSun / max(length(towardSun), 0.0001);
          gl_Position = projectionMatrix * vec4(vViewPosition, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        uniform vec3 uTint;
        uniform float uStrength;
        varying vec3 vOffset;
        varying vec3 vViewPosition;
        varying vec3 vSun;
        varying float vRadius;
        void main() {
          vec3 ray = normalize(vViewPosition);
          vec3 rim = vOffset - dot(vOffset, ray) * ray;
          float d = length(rim);
          float r = d / vRadius;
          float day = smoothstep(-1.0, 1.0, dot(rim, vSun) / max(d, 0.0001));
          float rise = smoothstep(0.36, 0.66, r);
          float fade = 1.0 - smoothstep(0.64, 0.96, r);
          float intensity = rise * fade * fade * mix(0.28, 1.0, day);
          gl_FragColor = vec4(uTint, uStrength * intensity);
          #include <colorspace_fragment>
        }
      `,
    });
    const tint = planet.theme
      ? atmosphereColors[planet.theme]
      : planet.surface.baseColor;
    this.uniforms = { uTint: { value: new Color(tint) }, uStrength: this.strength };
  }
}
