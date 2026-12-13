import type { AvoidPref, ReactionGroup } from '@/types';

const REACTION_GROUPS: Readonly<Record<ReactionGroup, readonly string[]>> = {
  acids: ['acids', 'aha', 'bha', 'pha'],
  retinoids: ['retinoids'],
  fragrance_essential_oils: ['fragrance', 'essential_oils'],
  preservatives_alcohol: ['preservatives', 'alcohol_denat'],
  other: [],
  none_noticed: [],
  unknown: [],
};

const AVOID_GROUPS: Readonly<Record<AvoidPref, readonly string[]>> = {
  silicones: ['silicones'],
  sulfates: ['sulfates'],
  parabens: ['parabens'],
  fragrance_essential_oils: ['fragrance', 'essential_oils'],
  alcohol: ['alcohol_denat'],
  comedogenic_oils: ['comedogenic_oils'],
  none: [],
};

export function groupsForReaction(reaction: ReactionGroup): readonly string[] {
  return REACTION_GROUPS[reaction];
}

export function groupsForAvoid(avoid: AvoidPref): readonly string[] {
  return AVOID_GROUPS[avoid];
}
