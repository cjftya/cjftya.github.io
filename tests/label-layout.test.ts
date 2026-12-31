import { expect, it } from 'vitest';
import { occluded, placeLabel } from '../src/ui/labelLayout';
const planet = { id: 'a', x: 150, y: 170, depth: 14, radius: 20 };
const viewport = { width: 320, height: 360 };
const size = { width: 94, height: 22 };

it('only suppresses labels behind a closer disc that covers the centre', () => {
  expect(occluded(planet, [{ ...planet, depth: 8 }])).toBe(true);
  expect(occluded(planet, [{ ...planet, depth: 19 }])).toBe(false);
  expect(occluded(planet, [{ ...planet, depth: 8, x: 170 }])).toBe(false);
});

it('avoids occupied labels and holds a clear slot across frames', () => {
  const first = placeLabel(planet, size, viewport, [], [planet], -1, false)!;
  const second = placeLabel(planet, size, viewport, [first.rect], [planet], -1, false)!;
  expect(second.slot).not.toBe(first.slot);
  expect(Math.abs(second.rect.y - first.rect.y)).toBeGreaterThan(size.height);
  expect(placeLabel(planet, size, viewport, [], [planet], second.slot, false)).toEqual(
    second,
  );
});

it('keeps edge labels within the viewport and yields to an open panel', () => {
  const edge = { ...planet, x: 3, y: 5 };
  const placement = placeLabel(edge, size, viewport, [], [edge], -1, false)!;
  expect(placement.rect.x).toBeGreaterThanOrEqual(6);
  expect(placement.rect.y).toBeGreaterThan(edge.y);
  expect(
    placeLabel(edge, size, viewport, [{ ...viewport, x: 0, y: 0 }], [edge], -1, true),
  ).toBeNull();
});
