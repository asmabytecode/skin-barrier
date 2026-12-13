import { withoutCyclePeriod } from '@/logic/journal';
import { QUESTION_IDS } from '@/schemas';
import type { PersistedState, ProductCategory, RoutineStep } from '@/types';

export type DataCategory = 'journal' | 'scans' | 'collection' | 'cycle';
export const DATA_CATEGORIES: readonly DataCategory[] = ['journal', 'scans', 'collection', 'cycle'];

const CYCLE_QUESTIONS: readonly string[] = [QUESTION_IDS.cycle, QUESTION_IDS.cycleEffects];
const isCycleAnswerKey = (key: string) =>
  CYCLE_QUESTIONS.some((id) => key === id || key.startsWith(`${id}:`));

function detachStep(step: RoutineStep, owned: readonly ProductCategory[]): RoutineStep {
  if (step.productId === undefined) return step;
  const detached = { ...step };
  delete detached.productId;
  detached.status = owned.includes(step.category)
    ? 'owned'
    : step.contentId !== undefined
      ? 'optional'
      : 'to_choose';
  return detached;
}

export function hasCycleData(state: PersistedState): boolean {
  const cycle = state.profile?.cycle;
  return (
    (cycle !== undefined &&
      (cycle.status !== null || cycle.phases.length > 0 || cycle.effects.length > 0)) ||
    state.journal.some((entry) => entry.cyclePeriod !== undefined) ||
    Object.keys(state.testDraft.answers).some(isCycleAnswerKey)
  );
}

export function deleteCategory(
  state: PersistedState,
  category: DataCategory,
  nowIso: string,
): PersistedState {
  switch (category) {
    case 'journal':
      return { ...state, journal: [] };
    case 'scans':
      return { ...state, scans: [] };
    case 'collection':
      return {
        ...state,
        products: [],
        routine: state.routine.map((routine) => ({
          ...routine,
          steps: routine.steps.map((step) => detachStep(step, state.careSetup.ownedCategories)),
        })),
        journal: state.journal.map((entry) =>
          entry.newProductIds.length > 0 ? { ...entry, newProductIds: [] } : entry,
        ),
      };
    case 'cycle': {
      const { profile } = state;
      const profileHasCycle =
        profile !== null &&
        (profile.cycle.status !== null ||
          profile.cycle.phases.length > 0 ||
          profile.cycle.effects.length > 0);
      return {
        ...state,
        profile:
          profile !== null && profileHasCycle
            ? {
                ...profile,
                cycle: { status: null, phases: [], effects: [] },
                revision: profile.revision + 1,
                updatedAt: nowIso,
              }
            : profile,
        testDraft: {
          ...state.testDraft,
          answers: Object.fromEntries(
            Object.entries(state.testDraft.answers).filter(([key]) => !isCycleAnswerKey(key)),
          ),
        },
        journal: withoutCyclePeriod(state.journal),
        settings: { ...state.settings, cycleTrackingVisible: false },
      };
    }
  }
}

export type DataSummary = {
  hasProfile: boolean;
  testAnswers: number;
  routineSteps: number;
  products: number;
  scans: number;
  journal: number;
};

export function summarizeData(state: PersistedState): DataSummary {
  return {
    hasProfile: state.profile !== null,
    testAnswers: Object.keys(state.testDraft.answers).length,
    routineSteps: state.routine.reduce((sum, routine) => sum + routine.steps.length, 0),
    products: state.products.length,
    scans: state.scans.length,
    journal: state.journal.length,
  };
}

export function photoIdsToKeep(
  state: PersistedState,
  category: DataCategory | 'all',
): string[] | null {
  const inCollection = state.products.map((product) => product.id);
  const checked = state.scans.map((scan) => scan.productSnapshot.id);
  switch (category) {
    case 'all':
      return [];
    case 'scans':
      return inCollection;
    case 'collection':
      return checked.filter((id) => !inCollection.includes(id));
    case 'journal':
    case 'cycle':
      return null;
  }
}

export function photoIdsAfterImport(state: PersistedState): string[] {
  return [
    ...new Set([
      ...state.products.map((product) => product.id),
      ...state.scans.map((scan) => scan.productSnapshot.id),
    ]),
  ];
}
