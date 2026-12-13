import type { MatchedIngredient, Observation, ScanResult } from '@/types';
import { DEFAULT_INCI_CONFIG, type InciConfig } from '../config';
import { coverageOfComposition, resolveComposition } from './composition';
import { benefits } from './steps/benefits';
import { duplicateActives } from './steps/duplicateActives';
import { ingredientCautions } from './steps/ingredientCautions';
import { limitations } from './steps/limitations';
import { doctorNotes, personalRestrictions } from './steps/personalRestrictions';
import { preferenceMismatches } from './steps/preferences';
import { routineConflicts } from './steps/routineConflicts';
import { decideStatus } from './steps/status';
import { effectiveGoals } from '../profile/effectiveGoals';
import { isPossible, type AnalyzeInput, type Draft } from './types';

function withIds(prefix: string, drafts: readonly Draft[]): Observation[] {
  return drafts.map((draft, index) => ({ ...draft, id: `${prefix}-${index + 1}` }));
}

export function analyzeProduct(
  input: AnalyzeInput,
  config: InciConfig = DEFAULT_INCI_CONFIG,
): ScanResult {
  const { id, product, profile, analysis, routines, products, content, now } = input;

  const composition = resolveComposition(product, content, config);
  const items = composition.ingredients;
  const coverage = coverageOfComposition(composition, config);

  const restrictions = personalRestrictions(items, profile, analysis, content);
  const notes = doctorNotes(analysis);
  const cautions = ingredientCautions(items, profile, content.ingredients);
  const conflicts = routineConflicts(product, items, routines, products, profile, content);
  const duplicates = duplicateActives(product, items, routines, products, content.ingredientGroups);
  const wishes = preferenceMismatches(items, analysis);
  const potential = benefits(items, effectiveGoals(profile.goals, analysis), content.ingredients);

  const ordered: Draft[] = [
    ...restrictions,
    ...notes,
    ...cautions,
    ...conflicts,
    ...duplicates,
    ...wishes,
  ];

  const status = decideStatus(ordered, items.length > 0, coverage);

  const missing = limitations(product, items, coverage);

  const matched: MatchedIngredient[] = items
    .filter((item) => item.matchType !== 'unknown')
    .map((item) => ({
      raw: item.raw,
      position: item.position,
      ingredientId: item.ingredientId,
      groupIds: item.groupIds,
      matchType: item.matchType,
      confirmed: !isPossible(item),
    }));

  return {
    id,
    productSnapshot: { ...product, ingredients: items },
    checkedAt: new Date(now).toISOString(),
    status,
    matched,
    warnings: withIds(`${id}-w`, ordered),
    unknown: composition.unknown,
    insufficientInfo: withIds(`${id}-i`, missing),
    benefits: potential,
    coverage,
    profileRevision: profile.revision,
  };
}
