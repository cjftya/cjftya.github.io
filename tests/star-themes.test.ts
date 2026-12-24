import { readFileSync } from 'node:fs';
import { Group, Mesh, PointLight } from 'three';
import { afterEach, describe, it, expect, vi } from 'vitest';
import { parseProjectCollection } from '../src/data/validation';
import { CoronaMaterial } from '../src/solar-system/CoronaMaterial';
import { Sun } from '../src/solar-system/Sun';
import { createStarLayers } from '../src/solar-system/stars';

const input = JSON.parse(
  readFileSync(new URL('../public/data/projects.json', import.meta.url), 'utf8'),
);
const profiles = parseProjectCollection(input).galaxies.map((g) => g.starProfile);
afterEach(() => vi.unstubAllGlobals());

describe('central stars', () => {
  it('loads the two themes and supports old profiles without a theme', () => {
    expect(profiles.map((p) => p.theme)).toEqual(['solar', 'prism']);
    const copy = structuredClone(input);
    delete copy.galaxies[0].starProfile.theme;
    expect(
      createStarLayers(parseProjectCollection(copy).galaxies[0]!.starProfile),
    ).toBeUndefined();
    copy.galaxies[0].starProfile.theme = 'unknown';
    expect(() => parseProjectCollection(copy)).toThrow(/starProfile.theme/);
  });

  it.each(profiles)(
    'builds finite, repeatable $theme geometry without rebuilding on updates',
    (profile) => {
      const first = createStarLayers(profile)!;
      const second = createStarLayers(profile)!;
      const layers = first.object.children;
      expect(layers).toHaveLength(profile.theme === 'solar' ? 2 : 3);
      first.update(2);
      layers.forEach((layer, i) => {
        const twin = second.object.children[i]!;
        if (!(layer instanceof Mesh && twin instanceof Mesh))
          throw Error('Missing star mesh');
        const position = layer.geometry.getAttribute('position');
        expect(position.count % 3).toEqual(0);
        expect(position.count).toBeGreaterThan(0);
        expect(position.array.every(Number.isFinite)).toBe(true);
        expect(
          Buffer.from(position.array.buffer).equals(
            Buffer.from(twin.geometry.getAttribute('position').array.buffer),
          ),
        ).toBe(true);
        expect(layer.rotation.y).not.toBe(twin.rotation.y);
        first.update(3);
        expect(layer.geometry.getAttribute('position')).toBe(position);
      });
      first.dispose();
      second.dispose();
    },
  );

  it('releases the old layers on every switch and retains a single light', () => {
    vi.stubGlobal('window', { matchMedia: () => ({ matches: false }) });
    const sun = new Sun();
    const light = sun.object.children.find((o) => o instanceof PointLight)!;
    const released: ReturnType<typeof vi.fn>[] = [];
    for (const profile of [...profiles, ...profiles]) {
      sun.setProfile(profile);
      const groups = sun.object.children.filter((o) => o instanceof Group);
      expect(groups).toHaveLength(1);
      expect(sun.object.children.filter((o) => o instanceof PointLight)).toEqual([
        light,
      ]);
      for (const mesh of groups[0]!.children) {
        if (!(mesh instanceof Mesh)) throw Error('Missing star mesh');
        for (const resource of [mesh.geometry, mesh.material]) {
          const fn = vi.fn();
          resource.addEventListener('dispose', fn);
          released.push(fn);
        }
      }
    }
    sun.dispose();
    for (const fn of released) expect(fn).toHaveBeenCalledOnce();
  });

  it('preserves the two corona meshes and respects zero opacity during pulses', () => {
    vi.stubGlobal('window', { matchMedia: () => ({ matches: false }) });
    const sun = new Sun();
    const halos = sun.object.children.flatMap((child) =>
      child instanceof Mesh && child.material instanceof CoronaMaterial
        ? [child.material]
        : [],
    );
    expect(halos).toHaveLength(2);
    for (const profile of profiles) {
      sun.setProfile(profile);
      expect(
        halos.every((m) => !m.depthWrite && m.transparent && m.strength.value > 0),
      ).toBe(true);
      sun.setProfile({ ...profile, corona: { ...profile.corona, opacity: 0 } });
      sun.update(2);
      expect(halos.map((m) => m.strength.value)).toEqual([0, 0]);
    }
    sun.dispose();
  });

  it('holds the layers still when reduced motion is enabled', () => {
    vi.stubGlobal('window', { matchMedia: () => ({ matches: true }) });
    const sun = new Sun();
    for (const profile of profiles) {
      sun.setProfile(profile);
      const group = sun.object.children.find((o) => o instanceof Group)!;
      sun.update(10);
      expect(group.children.every((o) => o.rotation.y === 0)).toBe(true);
      expect(group.scale.x).toBe(1);
    }
    sun.dispose();
  });
});
