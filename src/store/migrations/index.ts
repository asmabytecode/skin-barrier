export const STORE_VERSION = 3;

type Migration = (state: unknown) => unknown;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

const toVersion2: Migration = (state) => {
  if (!isRecord(state)) return state;
  const needs = Array.isArray(state['needs']) ? state['needs'] : [];
  return {
    ...state,
    careSetup: state['careSetup'] ?? {
      scenario: null,
      ownedCategories: [],
      builtForRevision: null,
    },
    needs: needs.filter(isRecord).map((need) => ({
      id: need['id'],
      done: need['done'] === true,
      dismissed: need['dismissed'] === true,
    })),
  };
};

const toVersion3: Migration = (state) => {
  if (!isRecord(state)) return state;
  const profile = state['profile'];
  if (!isRecord(profile)) return state;
  return {
    ...state,
    profile: {
      ...profile,
      reactionIngredients: Array.isArray(profile['reactionIngredients'])
        ? profile['reactionIngredients']
        : [],
    },
  };
};

const steps: Readonly<Record<number, Migration>> = { 1: toVersion2, 2: toVersion3 };

export function migrate(persisted: unknown, fromVersion: number): unknown {
  let state = persisted;
  for (let version = fromVersion; version < STORE_VERSION; version += 1) {
    const step = steps[version];
    if (step) state = step(state);
  }
  return state;
}
