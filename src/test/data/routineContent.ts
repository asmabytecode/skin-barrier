import type { ContentBundle, RoutineStepInfo } from '@/types';
import { profileContent } from './personas';

const META = { source: 'test fixture', reviewStatus: 'draft' as const };

export function stepInfo(partial: Partial<RoutineStepInfo> & { id: string }): RoutineStepInfo {
  return {
    ...META,
    kind: 'optional',
    category: 'serum',
    slots: ['pm'],
    title: `title ${partial.id}`,
    purpose: `purpose ${partial.id}`,
    frequency: 'one_two_per_week',
    lookFor: [],
    goals: [],
    reactionGroups: [],
    avoidTags: [],
    antiAging: false,
    ...partial,
  };
}

export const BASE_INFOS: RoutineStepInfo[] = (
  ['cleanser', 'moisturizer', 'sunscreen'] as const
).map((category) =>
  stepInfo({
    id: `step-base-${category}`,
    kind: 'base',
    category,
    slots: [],
    title: null,
    frequency: null,
    lookFor: category === 'cleanser' ? ['group-a'] : [],
  }),
);

export const OPT_BREAKOUTS = stepInfo({
  id: 'opt-breakouts',
  category: 'serum',
  slots: ['pm'],
  goals: ['reduce_breakouts'],
  lookFor: ['group-a'],
});

export const OPT_ANTI_AGE = stepInfo({
  id: 'opt-anti-age',
  category: 'serum',
  slots: ['pm'],
  goals: ['anti_aging'],
  antiAging: true,
});

export const OPT_HYDRATE_AM = stepInfo({
  id: 'opt-hydrate',
  category: 'toner_essence',
  slots: ['am'],
  goals: ['hydrate'],
});

export const OPT_ACID = stepInfo({
  id: 'opt-acid',
  category: 'exfoliant',
  slots: ['pm'],
  goals: ['reduce_breakouts'],
  reactionGroups: ['acids'],
});

export function routineContent(routineSteps: RoutineStepInfo[]): ContentBundle {
  return { ...profileContent(), routineSteps };
}
