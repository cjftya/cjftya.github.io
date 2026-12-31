import type { PlanetSettings, ThemeId } from '../../data/Project';
import { Relief, type PlanetTheme } from './Relief';
import { crystal } from './crystal';
import { coral } from './coral';
import { forest } from './forest';
import { ice } from './ice';
import { xmas } from './xmas';
import { blossom } from './blossom';
import { lava } from './lava';
import { mushroom } from './mushroom';
import { moon } from './moon';
import { machine } from './machine';
import { islands } from './islands';
import { storage } from './storage';
import { desert } from './desert';

const themes = {
  crystal,
  coral,
  forest,
  ice,
  xmas,
  blossom,
  lava,
  mushroom,
  moon,
  machine,
  islands,
  desert,
  storage,
} satisfies Record<ThemeId, PlanetTheme>;

export function buildRelief(planet: PlanetSettings) {
  if (!planet.theme) return undefined;
  const relief = new Relief(planet.seed);
  themes[planet.theme](relief);
  return relief.finish(planet.shape.radius);
}
