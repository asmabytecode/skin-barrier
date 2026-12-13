import type { Condition, Symptoms } from '@/types';

export const SYMPTOM_KEYS = [
  'dryness',
  'oiliness',
  'redness',
  'sensitivity',
  'burning',
  'breakouts',
  'flaking',
] as const satisfies readonly (keyof Symptoms)[];
export type SymptomKey = (typeof SYMPTOM_KEYS)[number];

export const SYMPTOM_CONDITION: Readonly<Record<SymptomKey, Condition | null>> = {
  dryness: 'dehydrated',
  oiliness: null,
  redness: 'sensitive',
  sensitivity: 'sensitive',
  burning: 'reactive',
  breakouts: 'breakouts',
  flaking: 'dehydrated',
};
