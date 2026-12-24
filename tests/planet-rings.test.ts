import type { Mesh, RingGeometry, ShaderMaterial } from 'three';
import { InstancedMesh, Matrix4, Vector3 } from 'three';
import { describe, expect, it, vi } from 'vitest';
import { createValidProjectCollection } from './fixtures';
import { PlanetBuilder } from '../src/planets/PlanetBuilder';
import { PlanetRing } from '../src/planets/PlanetRing';

describe('planet rings', () => {
  it('skips disabled and zero-width rings', async () => {
    const project = createValidProjectCollection().projects[0]!;
    for (const [enabled, width] of [
      [false, 0.2],
      [true, 0],
    ] as const) {
      Object.assign(project.planet.ring, { enabled, width });
      const planet = await new PlanetBuilder().build(project);
      planet.bodyAnchor.traverse((o) => expect(o).not.toBeInstanceOf(PlanetRing));
      planet.dispose();
    }
  });
  it('keeps a repeatable batch, advances time and releases instance buffers', async () => {
    const project = createValidProjectCollection().projects[0]!;
    project.planet.theme = 'crystal';
    Object.assign(project.planet.ring, { enabled: true, width: 0.15, tilt: 20 });
    const planet = await new PlanetBuilder().build(project);
    const rings: PlanetRing[] = [];
    planet.bodyAnchor.traverse((o) => {
      if (o instanceof PlanetRing) rings.push(o);
    });
    expect(rings).toHaveLength(1);
    const ring = rings[0]!;
    const [bands, shards] = ring.children as [Mesh, InstancedMesh];
    expect(shards).toBeInstanceOf(InstancedMesh);
    expect(ring.children).toHaveLength(2);
    const inner = (bands.geometry as RingGeometry).parameters.innerRadius;
    const repeat = new PlanetRing(project.planet, inner);
    expect((repeat.children[1] as InstancedMesh).instanceMatrix.array).toEqual(
      shards.instanceMatrix.array,
    );
    const m = new Matrix4();
    for (let i = 0; i < shards.count; i++) {
      shards.getMatrixAt(i, m);
      const center = new Vector3().setFromMatrixPosition(m);
      expect(center.length() - m.getMaxScaleOnAxis()).toBeGreaterThan(
        planet.selectableMesh.geometry.boundingSphere!.radius,
      );
    }
    const version = shards.instanceMatrix.version;
    planet.update(0.25);
    for (const mesh of [bands, shards])
      expect((mesh.material as ShaderMaterial).uniforms.uTime!.value).toBe(0.25);
    expect(shards.instanceMatrix.version).toBe(version);
    const dispose = vi.spyOn(shards, 'dispose');
    planet.dispose();
    expect(dispose).toHaveBeenCalledOnce();
  });
});
