import type { PlanetSettings, ThemeId } from '../../data/Project';
import { Relief, type PlanetTheme } from './Relief';
import { crystal } from './crystal';
import { forest } from './forest';
import { ice } from './ice';

const themes = { crystal, forest, ice } satisfies Record<ThemeId, PlanetTheme>;
export function buildRelief(planet: PlanetSettings) {
  if (!planet.theme) return undefined;
  const relief = new Relief(planet.seed);
  themes[planet.theme](relief);
  return relief.finish(planet.shape.radius);
}
