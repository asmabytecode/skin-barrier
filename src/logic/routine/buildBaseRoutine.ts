import type {
  ContentBundle,
  Frequency,
  ProductCategory,
  Routine,
  RoutineStep,
  SkinProfile,
  Slot,
} from '@/types';
import type { ProfileAnalysis } from '../profile';
import { selectOptionalSteps } from './optional';
import type { BuiltRoutine, RoutineNote } from './types';

type BaseStep = { category: ProductCategory; frequency: Frequency };

const BASE_STEPS: Record<Slot, readonly BaseStep[]> = {
  am: [
    { category: 'cleanser', frequency: 'as_needed' },
    { category: 'moisturizer', frequency: 'daily' },
    { category: 'sunscreen', frequency: 'daily' },
  ],
  pm: [
    { category: 'cleanser', frequency: 'daily' },
    { category: 'moisturizer', frequency: 'daily' },
  ],
};

export const BASE_CATEGORIES: readonly ProductCategory[] = ['cleanser', 'moisturizer', 'sunscreen'];

export const ROUTINE_IDS: Record<Slot, string> = { am: 'routine-am', pm: 'routine-pm' };

export const baseStepId = (slot: Slot, category: ProductCategory) => `${slot}-${category}`;
export const optionalStepId = (slot: Slot, contentId: string) => `${slot}-opt-${contentId}`;

export function buildBaseRoutine(
  profile: Pick<SkinProfile, 'goals'>,
  analysis: ProfileAnalysis,
  ownedCategories: readonly ProductCategory[],
  content: Pick<ContentBundle, 'routineSteps'>,
): BuiltRoutine {
  const { chosen } = selectOptionalSteps(profile, analysis, content);

  const routines = (['am', 'pm'] as const).map((slot): Routine => {
    const steps: RoutineStep[] = BASE_STEPS[slot].map((base) => ({
      id: baseStepId(slot, base.category),
      order: 0,
      category: base.category,
      status: ownedCategories.includes(base.category) ? 'owned' : 'to_choose',
      frequency: base.frequency,
    }));

    for (const { info, slot: optionalSlot } of chosen) {
      if (optionalSlot !== slot) continue;
      const optional: RoutineStep = {
        id: optionalStepId(slot, info.id),
        order: 0,
        category: info.category,
        contentId: info.id,
        status: 'optional',
        frequency: info.frequency ?? 'as_needed',
      };
      const last = steps[steps.length - 1];
      if (slot === 'am' && last?.category === 'sunscreen')
        steps.splice(steps.length - 1, 0, optional);
      else steps.push(optional);
    }

    return {
      id: ROUTINE_IDS[slot],
      slot,
      steps: steps.map((step, order) => ({ ...step, order })),
    };
  });

  const notes: RoutineNote[] = [];
  const medical = analysis.restrictions.medicalNotes;
  if (medical.includes('prescribed_derm_treatment')) notes.push('follow_doctor_scheme');
  if (analysis.mode !== 'standard' || medical.length > 0) notes.push('no_extra_steps');

  return { routines, notes };
}
