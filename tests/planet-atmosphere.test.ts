import { readFileSync } from 'node:fs';
import { AdditiveBlending, BackSide, Mesh } from 'three';
import { describe, expect, it, vi } from 'vitest';
import { parseProjectCollection } from '../src/data/validation';
import { PlanetBuilder } from '../src/planets/PlanetBuilder';
import { AtmosphereMaterial } from '../src/solar-system/AtmosphereMaterial';
import { createValidProjectCollection } from './fixtures';

describe('planet atmospheres', () => {
  it('uses one back-facing shell and a stable tint per theme, including satellites', async () => {
    const { projects } = parseProjectCollection(
      JSON.parse(
        readFileSync(new URL('../public/data/projects.json', import.meta.url), 'utf8'),
      ),
    );
    const colors = new Map<string, string>();
    for (const project of projects) {
      const planet = await new PlanetBuilder().build(project);
      const shells: AtmosphereMaterial[] = [];
      planet.orbitPlane.traverse((object) => {
        if (object instanceof Mesh && object.material instanceof AtmosphereMaterial)
          shells.push(object.material);
      });
      expect(shells).toHaveLength(1);
      const material = shells[0]!;
      expect(material.side).toBe(BackSide);
      expect(material.depthWrite).toBe(false);
      expect(material.blending).toBe(AdditiveBlending);
      const tint = material.uniforms.uTint!.value.getHexString();
      const theme = project.planet.theme!;
      if (colors.has(theme)) expect(tint).toBe(colors.get(theme));
      colors.set(theme, tint);
      const resting = material.strength.value;
      planet.setHovered(true);
      planet.update(1);
      const hover = material.strength.value;
      planet.setSelected(true);
      planet.update(1);
      expect(hover).toBeGreaterThan(resting);
      expect(material.strength.value).toBeGreaterThan(hover);
      expect(material.strength.value).toBeLessThan(0.5);
      planet.setHovered(false);
      planet.setSelected(false);
      planet.update(2);
      expect(material.strength.value).toBeCloseTo(resting);
      const dispose = vi.spyOn(material, 'dispose');
      planet.dispose();
      expect(dispose).toHaveBeenCalledOnce();
    }
    expect(new Set(colors.values()).size).toBe(colors.size);
  });
  it('falls back to the base color without a theme', () => {
    const planet = createValidProjectCollection().projects[0]!.planet;
    const material = new AtmosphereMaterial(planet);
    expect('#' + material.uniforms.uTint!.value.getHexString()).toBe(
      planet.surface.baseColor.toLowerCase(),
    );
    material.dispose();
  });
});
