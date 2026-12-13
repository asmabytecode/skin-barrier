export const OBSERVATION_TEMPLATE_IDS = {
  missingCleanser: 'obs-missing-cleanser',
  missingMoisturizer: 'obs-missing-moisturizer',
  missingSunscreen: 'obs-missing-sunscreen',
  conflict: 'obs-conflict',
  manyActives: 'obs-many-actives',
  manyActivesSensitive: 'obs-many-actives-sensitive',
  duplicateActive: 'obs-duplicate-active',
  personalRestriction: 'obs-personal-restriction',
  preferenceMismatch: 'obs-preference-mismatch',
  incompleteNoComposition: 'obs-incomplete-no-composition',
  incompleteLowCoverage: 'obs-incomplete-low-coverage',
  doctorNote: 'obs-doctor-note',
} as const;

export type ObservationTemplateId =
  (typeof OBSERVATION_TEMPLATE_IDS)[keyof typeof OBSERVATION_TEMPLATE_IDS];
