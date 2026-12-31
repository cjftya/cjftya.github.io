export interface Rect {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface Disc {
  id: string;
  x: number;
  y: number;
  radius: number;
  depth: number;
}

export function occluded(body: Disc, bodies: readonly Disc[]): boolean {
  // Keep partially exposed bodies selectable until their centre is well behind the limb.
  return bodies.some(
    (other) =>
      other.depth < body.depth &&
      Math.hypot(other.x - body.x, other.y - body.y) + body.radius * 0.35 <
        other.radius,
  );
}

function overlaps(a: Rect, b: Rect) {
  return (
    a.x < b.x + b.width + 5 &&
    a.x + a.width + 5 > b.x &&
    a.y < b.y + b.height + 4 &&
    a.y + a.height + 4 > b.y
  );
}

function hitsDisc(rect: Rect, disc: Disc) {
  const dx = Math.max(0, rect.x - disc.x, disc.x - rect.x - rect.width);
  const dy = Math.max(0, rect.y - disc.y, disc.y - rect.y - rect.height);
  return dx * dx + dy * dy < (disc.radius + 3) ** 2;
}

export function placeLabel(
  body: Disc,
  size: Pick<Rect, 'width' | 'height'>,
  viewport: Pick<Rect, 'width' | 'height'>,
  taken: readonly Rect[],
  bodies: readonly Disc[],
  previous: number,
  priority: boolean,
) {
  const { width, height } = size;
  const margin = 6;
  const gap = body.radius * 1.32 + Math.max(8, body.radius * 0.19);
  const left = Math.max(
    margin,
    Math.min(viewport.width - width - margin, body.x - width / 2),
  );
  const above = body.y - gap - height;
  const below = body.y + gap;
  const shift = Math.min(width * 0.36, 32);
  const choices = [
    [left, above],
    [left - shift, above],
    [left + shift, above],
    [left, above - height - 5],
    [left, below],
    [left, below + height + 5],
  ] as const;
  // Prefer a stable slot while two moving labels pass each other.
  for (let i = -1; i < choices.length; i++) {
    const slot = i === -1 ? previous : i;
    const choice = choices[slot];
    if (!choice || (i >= 0 && i === previous)) continue;
    const [x, y] = choice;
    const rect = { x: Math.round(x * 4) / 4, y: Math.round(y * 4) / 4, width, height };
    if (
      rect.x < margin ||
      rect.y < margin ||
      rect.x + width > viewport.width - margin ||
      rect.y + height > viewport.height - margin
    )
      continue;
    if (taken.some((r) => overlaps(rect, r)) || bodies.some((d) => hitsDisc(rect, d)))
      continue;
    return { rect, slot };
  }
  if (priority) {
    const rect = {
      x: left,
      y: Math.max(margin, Math.min(above, viewport.height - height - margin)),
      width,
      height,
    };
    if (!taken.some((r) => overlaps(rect, r))) return { rect, slot: -1 };
  }
  return null;
}
