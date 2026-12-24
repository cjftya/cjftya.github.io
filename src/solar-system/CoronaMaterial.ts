import { AdditiveBlending, Color, ShaderMaterial } from 'three';

// Both shells use the same program. Project the radius perpendicular to the
// viewing ray so the falloff follows the star even off-axis and during zoom.
export class CoronaMaterial extends ShaderMaterial {
  readonly tint = new Color('#ff9e6d');
  readonly strength = { value: 0 };

  constructor() {
    super({
      transparent: true,
      depthWrite: false,
      blending: AdditiveBlending,
      toneMapped: false,
      vertexShader: /* glsl */ `
        varying vec3 vOffset;
        varying vec3 vViewPosition;
        void main() {
          vOffset = mat3(modelViewMatrix) * position;
          vViewPosition = modelViewMatrix[3].xyz + vOffset;
          gl_Position = projectionMatrix * vec4(vViewPosition, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        uniform vec3 uTint;
        uniform float uStrength;
        varying vec3 vOffset;
        varying vec3 vViewPosition;
        void main() {
          vec3 ray = normalize(vViewPosition);
          float distanceToAxis = length(cross(ray, vOffset));
          float radius = distanceToAxis / length(vOffset);
          // Keep the bright core legible and fade before the polygon boundary.
          float rise = smoothstep(0.12, 0.55, radius);
          float fade = 1.0 - smoothstep(0.50, 0.96, radius);
          gl_FragColor = vec4(uTint, uStrength * rise * fade * fade);
          #include <colorspace_fragment>
        }
      `,
    });
    this.uniforms = { uTint: { value: this.tint }, uStrength: this.strength };
  }
}
