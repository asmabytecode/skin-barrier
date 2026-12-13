import type { AvoidPref, ReactionGroup } from '@/types';
import type { Restrictions } from './types';

export type Candidate = {
  id: string;
  priority: number;
  reactionGroups: readonly ReactionGroup[];
  avoidTags: readonly AvoidPref[];
};

const REACTION_PRIORITY = 2;
const FIRST_FILTERED_BY_WISHES = 6;

export function applyRestrictions<T extends Candidate>(
  candidates: readonly T[],
  restrictions: Restrictions,
): T[] {
  return candidates.filter((candidate) => {
    const clashesWithReaction = candidate.reactionGroups.some((group) =>
      restrictions.reactions.includes(group),
    );
    if (clashesWithReaction && candidate.priority > REACTION_PRIORITY) return false;

    const clashesWithWish = candidate.avoidTags.some((tag) => restrictions.avoid.includes(tag));
    if (clashesWithWish && candidate.priority >= FIRST_FILTERED_BY_WISHES) return false;

    return true;
  });
}
