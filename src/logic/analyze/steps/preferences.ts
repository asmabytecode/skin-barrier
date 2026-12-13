import type { ParsedIngredient } from '@/types';
import type { ProfileAnalysis } from '../deps';
import { groupsForAvoid } from '../groupMap';
import type { Draft } from '../types';
import { newDraft } from '../types';
import { hitsInGroups } from './personalRestrictions';

export function preferenceMismatches(
  items: readonly ParsedIngredient[],
  analysis: Pick<ProfileAnalysis, 'restrictions'>,
): Draft[] {
  const drafts: Draft[] = [];
  for (const avoid of analysis.restrictions.avoid) {
    const hit = hitsInGroups(items, groupsForAvoid(avoid));
    if (!hit) continue;
    drafts.push(
      newDraft({
        kind: 'preference_mismatch',
        key: avoid,
        ingredientIds: hit.ids,
        groupIds: hit.groups,
        possible: hit.possible,
      }),
    );
  }
  return drafts;
}
