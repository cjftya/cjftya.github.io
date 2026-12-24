import { PerspectiveCamera } from 'three';
import { describe, expect, it } from 'vitest';
import { PlanetPicker } from '../src/core/interaction/PlanetPicker';
import type { SolarSystem } from '../src/solar-system/SolarSystem';

function pointer(
  canvas: EventTarget,
  type: string,
  id: number,
  x = 50,
  button = 0,
): void {
  const event = new Event(type);
  Object.assign(event, {
    pointerId: id,
    clientX: x,
    clientY: 50,
    pointerType: button === 0 ? 'touch' : 'mouse',
    button,
  });
  canvas.dispatchEvent(event);
}

describe('planet picker gestures', () => {
  function setup() {
    const canvas = new EventTarget() as HTMLCanvasElement;
    canvas.getBoundingClientRect = () =>
      ({ left: 0, top: 0, width: 100, height: 100 }) as DOMRect;
    const solarSystem = {
      getSelectableMeshes: () => [],
    } as unknown as SolarSystem;
    const selections: unknown[] = [];
    const picker = new PlanetPicker(
      canvas,
      new PerspectiveCamera(),
      solarSystem,
      (project) => selections.push(project),
      () => {},
    );

    return { canvas, selections, picker };
  }

  it('ignores returning drags, but accepts the next tap', () => {
    const { canvas, selections, picker } = setup();
    pointer(canvas, 'pointerdown', 1);
    pointer(canvas, 'pointermove', 1, 90);
    pointer(canvas, 'pointerup', 1, 52);
    expect(selections).toEqual([]);
    pointer(canvas, 'pointerdown', 2);
    pointer(canvas, 'pointerup', 2, 58);
    expect(selections).toEqual([null]);
    picker.dispose();
  });

  it.each([1, 2])('ignores mouse button %i', (button) => {
    const { canvas, selections, picker } = setup();
    pointer(canvas, 'pointerdown', 1, 50, button);
    pointer(canvas, 'pointerup', 1, 50, button);
    expect(selections).toEqual([]);
    picker.dispose();
  });

  it('treats a single tap as a selection but ignores both releases after a pinch', () => {
    const { canvas, selections, picker } = setup();
    pointer(canvas, 'pointerdown', 1);
    pointer(canvas, 'pointerdown', 2);
    pointer(canvas, 'pointerup', 2);
    pointer(canvas, 'pointerup', 1);
    expect(selections).toEqual([]);

    pointer(canvas, 'pointerdown', 3);
    pointer(canvas, 'pointerup', 3);
    expect(selections).toEqual([null]);
    picker.dispose();
  });
});
