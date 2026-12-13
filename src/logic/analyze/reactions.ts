import type { Product, SkinProfile } from '@/types';

export type ReactionMarked = {
  profile: SkinProfile;
  product: Product;
  added: string[];
};

export function markReaction(
  profile: SkinProfile,
  product: Product,
  ingredientIds: readonly string[],
  nowIso: string,
): ReactionMarked {
  const chosen = [...new Set(ingredientIds)];
  const added = chosen.filter((id) => !profile.reactionIngredients.includes(id));
  const nextProfile: SkinProfile =
    added.length === 0
      ? profile
      : {
          ...profile,
          reactionIngredients: [...profile.reactionIngredients, ...added],
          revision: profile.revision + 1,
          updatedAt: nowIso,
        };
  const nextProduct: Product = {
    ...product,
    userReactions: [...product.userReactions, { at: nowIso, note: chosen.join(', ') }],
  };
  return { profile: nextProfile, product: nextProduct, added };
}
