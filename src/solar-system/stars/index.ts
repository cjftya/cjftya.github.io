import type { StarProfile, StarTheme } from '../../data/Project';
import type { StarLayers } from './FacetLayer';
import { solar } from './solar';
import { prism } from './prism';

const themes = { solar, prism } satisfies Record<
  StarTheme,
  (profile: StarProfile) => StarLayers
>;

export function createStarLayers(profile: StarProfile) {
  return profile.theme ? themes[profile.theme](profile) : undefined;
}
