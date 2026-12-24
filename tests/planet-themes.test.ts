import { Mesh, RingGeometry, Vector3 } from 'three';
import { describe, it, expect } from 'vitest';
import { planetThemes } from '../src/data/Project';
import { parseProjectCollection } from '../src/data/validation';
import { PlanetBuilder } from '../src/planets/PlanetBuilder';
import { buildRelief } from '../src/planets/themes';
import { createValidProjectCollection } from './fixtures';

describe('procedural planet themes', () => {
  it('keeps unthemed projects on the original surface and rejects unknown themes', async () => {
    const input = createValidProjectCollection();
    const project = input.projects[0]!;
    expect(buildRelief(project.planet)).toBeUndefined();
    const planet = await new PlanetBuilder().build(project);
    expect(planet.selectableMesh.geometry.getAttribute('position').count).toBe(960);
    planet.dispose();
    Object.assign(project.planet, { theme: 'missing' });
    expect(() => parseProjectCollection(input)).toThrow(/planet.theme/);
  });

  it.each(planetThemes)(
    '%s generates repeatable relief and leaves space for rings',
    async (theme) => {
      const input = createValidProjectCollection();
      const settings = input.projects[0]!.planet;
      settings.theme = theme;
      settings.ring.enabled = true;
      settings.ring.width = 0.1;
      const project = parseProjectCollection(input).projects[0]!;
      expect(project.planet.theme).toBe(theme);
      const planet = await new PlanetBuilder().build(project);
      const mesh = planet.selectableMesh;
      const geometry = mesh.geometry;
      const positions = geometry.getAttribute('position');
      const radius = settings.shape.radius;
      const limit = geometry.boundingSphere!.radius;
      expect(limit).toBeGreaterThan(radius);
      expect(limit).toBeLessThan(radius * 1.5);
      expect(positions.count / 3).toBeLessThan(10000);
      expect(geometry.getAttribute('color').count).toBe(positions.count);
      const normal = geometry.getAttribute('normal');
      const v = new Vector3();
      let valid = true;
      for (let i = 0; i < positions.count; i++) {
        if (!(
          v.fromBufferAttribute(positions, i).length() <= limit + 1e-5 &&
          v.fromBufferAttribute(normal, i).length() > 0.99
        ))
          valid = false;
      }
      expect(valid).toBe(true);
      let inner = 0;
      planet.bodyAnchor.traverse((o) => {
        if (o instanceof Mesh && o.geometry instanceof RingGeometry)
          inner = o.geometry.parameters.innerRadius;
      });
      expect(inner).toBeGreaterThan(limit);
      expect(planet.focusRadius).toBeCloseTo(inner + settings.ring.width);
      const repeat = buildRelief(settings)!;
      const changed = buildRelief({ ...settings, seed: settings.seed + 1 })!;
      for (const key of ['position', 'color']) {
        const bytes = geometry.getAttribute(key).array;
        expect(
          Buffer.from(bytes.buffer).equals(
            Buffer.from(repeat.getAttribute(key).array.buffer),
          ),
        ).toBe(true);
        expect(
          Buffer.from(bytes.buffer).equals(
            Buffer.from(changed.getAttribute(key).array.buffer),
          ),
        ).toBe(false);
      }
      repeat.dispose();
      changed.dispose();
      planet.dispose();
    },
  );
});
