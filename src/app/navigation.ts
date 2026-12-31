const PROJECT = 'jellyPlantsProjectId';
const GALAXY = 'jellyPlantsGalaxyId';

function asRecord(value: unknown): Record<string, unknown> {
  return typeof value === 'object' && value !== null
    ? (value as Record<string, unknown>)
    : {};
}

export function readNavigation(state: unknown) {
  const { [GALAXY]: galaxyId, [PROJECT]: projectId } = asRecord(state);
  return {
    galaxyId: typeof galaxyId === 'string' ? galaxyId : null,
    projectId: typeof projectId === 'string' ? projectId : null,
  };
}

export function writeNavigation(
  galaxyId: string | null,
  projectId: string | null,
  mode: 'push' | 'replace',
) {
  const history = window.history;
  const state = {
    ...asRecord(history.state),
    [GALAXY]: galaxyId,
    [PROJECT]: projectId,
  };
  if (mode === 'push') history.pushState(state, '');
  else history.replaceState(state, '');
}
