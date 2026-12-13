import type { ContentBundle, SkinProfile, TestAnswers } from '@/types';
import { evaluateSafety, type SafetyResult } from '../safety';
import { extractProfileFields } from './extractProfile';
import { RULES } from './rules';
import type { AnalysisDraft } from './ruleTypes';
import type { ProfileAnalysis, ProfileFields, ProfileIdentity } from './types';

function emptyDraft(): AnalysisDraft {
  return {
    mode: null,
    restrictions: { reactions: [], avoid: [], medicalNotes: [] },
    typeBlocks: [],
    conditionBlocks: [],
    notes: [],
    minorMode: false,
  };
}

export function analyzeFields(
  fields: ProfileFields,
  safety: SafetyResult,
  content: ContentBundle,
): ProfileAnalysis {
  const draft = emptyDraft();
  for (const rule of RULES) rule.apply({ fields, safety, content }, draft);

  return {
    mode: draft.mode ?? 'standard',
    restrictions: draft.restrictions,
    textBlocks: [...draft.typeBlocks, ...draft.conditionBlocks],
    notes: draft.notes,
    minorMode: draft.minorMode,
  };
}

export function buildProfile(
  answers: TestAnswers,
  content: ContentBundle,
  now: number,
  identity: ProfileIdentity,
): { profile: SkinProfile; analysis: ProfileAnalysis } {
  const fields = extractProfileFields(answers);
  const analysis = analyzeFields(fields, evaluateSafety(answers), content);

  const profile: SkinProfile = {
    ...fields,
    id: identity.id,
    revision: identity.revision,
    contradictions: [],
    reactionIngredients: [...(identity.reactionIngredients ?? [])],
    createdAt: identity.createdAt,
    updatedAt: new Date(now).toISOString(),
  };

  return { profile, analysis };
}
