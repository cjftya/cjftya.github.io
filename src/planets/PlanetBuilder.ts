import type { ThemeId } from '../data/Project';
import { PlanetRing } from './PlanetRing';
import { buildRelief } from './themes';
import {
  BufferAttribute,
  Color,
  IcosahedronGeometry,
  MeshStandardMaterial,
} from 'three';
import { Planet } from '../solar-system/Planet';
import type { PlanetDefinition } from './PlanetDefinition';
import { sampleSeededNoise } from './generators/seededNoise';
import { sampleSurfacePattern } from './generators/surfacePattern';

export class PlanetBuilder {
  async build(definition: PlanetDefinition): Promise<Planet> {
    const geometry =
      buildRelief(definition.planet) ?? this.buildDefaultGeometry(definition);
    const material = new MeshStandardMaterial({
      color: '#ffffff',
      vertexColors: true,
      emissive: definition.planet.surface.baseColor,
      emissiveIntensity: 0.055,
      roughness: 0.72,
      metalness: 0.06,
    });

    const surfaceTime = { value: 0 };
    const { radius } = definition.planet.shape;
    let ringRadius = radius * 1.22;
    if (definition.planet.theme) {
      ringRadius = Math.max(
        ringRadius,
        (geometry.boundingSphere?.radius ?? radius) + radius * 0.045,
      );
      // The default solid selection glow hides relief on the night side.
      // Use the existing intensity as a soft, camera-relative fill on each facet.
      material.emissive.set(0xffffff);
      const theme = definition.planet.theme;
      const effect = surfaceEffects[theme] ?? '';
      material.customProgramCacheKey = () => 'relief-' + (effect ? theme : 'plain');
      material.onBeforeCompile = (shader) => {
        shader.uniforms.uSurfaceTime = surfaceTime;
        shader.fragmentShader = 'uniform float uSurfaceTime;\n' + shader.fragmentShader;
        shader.fragmentShader = shader.fragmentShader.replace(
          '#include <emissivemap_fragment>',
          `#include <emissivemap_fragment>
           float key = max(dot(normal, normalize(vec3(-0.55,0.8,0.45))),0.0);
           totalEmissiveRadiance = diffuseColor.rgb *
             (0.13 + totalEmissiveRadiance.r * 0.57 + key * 0.48);
           ${effect}`,
        );
      };
    }

    const ring =
      definition.planet.ring.enabled && definition.planet.ring.width > 0
        ? new PlanetRing(definition.planet, ringRadius)
        : undefined;

    return new Planet(definition, geometry, material, ring, surfaceTime);
  }

  private buildDefaultGeometry(definition: PlanetDefinition) {
    const geometry = new IcosahedronGeometry(definition.planet.shape.radius, 3);
    this.deformGeometry(geometry, definition);
    this.applyProceduralColors(geometry, definition);

    return geometry;
  }

  private deformGeometry(
    geometry: IcosahedronGeometry,
    definition: PlanetDefinition,
  ): void {
    const { radius, roughness, frequency } = definition.planet.shape;
    const position = geometry.getAttribute('position');

    for (let index = 0; index < position.count; index += 1) {
      const x = position.getX(index);
      const y = position.getY(index);
      const z = position.getZ(index);
      const length = Math.hypot(x, y, z);
      const normalX = x / length;
      const normalY = y / length;
      const normalZ = z / length;
      const noise = sampleSeededNoise(
        normalX * frequency,
        normalY * frequency,
        normalZ * frequency,
        definition.planet.seed,
      );
      const displacedRadius = radius * (1 + (noise * 2 - 1) * roughness);

      position.setXYZ(
        index,
        normalX * displacedRadius,
        normalY * displacedRadius,
        normalZ * displacedRadius,
      );
    }

    position.needsUpdate = true;
    geometry.computeVertexNormals();
    geometry.computeBoundingSphere();
  }

  private applyProceduralColors(
    geometry: IcosahedronGeometry,
    definition: PlanetDefinition,
  ): void {
    const position = geometry.getAttribute('position');
    const colors = new Float32Array(position.count * 3);
    const baseColor = new Color(definition.planet.surface.baseColor);
    const color = new Color();

    for (let index = 0; index < position.count; index += 1) {
      const x = position.getX(index);
      const y = position.getY(index);
      const z = position.getZ(index);
      const length = Math.hypot(x, y, z);
      const pattern = sampleSurfacePattern(
        x / length,
        y / length,
        z / length,
        definition.planet.seed,
      );
      color.copy(baseColor).offsetHSL(pattern * 0.035, pattern * 0.12, pattern * 0.21);
      color.toArray(colors, index * 3);
    }

    geometry.setAttribute('color', new BufferAttribute(colors, 3));
  }
}

// Gate highlights by the linear vertex palette so rock and ocean stay dark.
const surfaceEffects: Partial<Record<ThemeId, string>> = {
  crystal: `
    float phase=dot(normal,vec3(9.,13.,7.));
    float flash=pow(max(0.,sin(uSurfaceTime*1.25+phase)),30.);
    totalEmissiveRadiance += vec3(.59,.82,1.) * flash
      * smoothstep(.11,.52,diffuseColor.g) * smoothstep(.2,.85,normal.z);`,
  lava: `
    float heat=.32+.22*sin(uSurfaceTime*1.15+dot(diffuseColor.rgb,vec3(0.,2.,1.)));
    totalEmissiveRadiance += diffuseColor.rgb*heat*smoothstep(.28,.9,diffuseColor.r);`,
  xmas: `
    // Only warm, saturated window panes and ornaments emit light.
    float lamp=smoothstep(.57,.89,diffuseColor.r)
      *smoothstep(.23,.53,diffuseColor.g)
      *(1.-smoothstep(.23,.55,diffuseColor.b));
    float shimmer=.78+.13*sin(uSurfaceTime*.9+dot(normal,vec3(5.,8.,6.)));
    totalEmissiveRadiance+=vec3(1.,.64,.22)*lamp*shimmer;`,
  ice: `
    vec3 reflection=normalize(vec3(.54*sin(uSurfaceTime*.48),.4,.9));
    float glint=pow(max(0.,dot(normal,reflection)),48.);
    totalEmissiveRadiance += vec3(.32,.43,.49)*glint*smoothstep(.27,.7,diffuseColor.g);`,
};
