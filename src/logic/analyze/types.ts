import type {
  CompatibilityRule,
  Ingredient,
  IngredientGroup,
  Observation,
  ParsedIngredient,
  Product,
  Routine,
  SkinProfile,
} from '@/types';
import type { ProfileAnalysis } from '../profile';

export type AnalyzeContent = {
  readonly ingredients: readonly Ingredient[];
  readonly ingredientGroups: readonly IngredientGroup[];
  readonly compatRules: readonly CompatibilityRule[];
};

export type AnalyzeInput = {
  id: string;
  product: Product;
  profile: SkinProfile;
  analysis: Pick<ProfileAnalysis, 'restrictions' | 'minorMode'>;
  routines: readonly Routine[];
  products: readonly Product[];
  content: AnalyzeContent;
  now: number;
};

export type Draft = Omit<Observation, 'id'>;

export type Composition = {
  ingredients: ParsedIngredient[];
  unknown: string[];
};

export function isPossible(item: ParsedIngredient): boolean {
  return item.matchType === 'fuzzy' && !item.confirmed;
}

export function isRecognized(item: ParsedIngredient): boolean {
  return item.matchType !== 'unknown' && !isPossible(item);
}

export function newDraft(partial: Partial<Draft> & Pick<Draft, 'kind'>): Draft {
  return {
    ingredientIds: [],
    ruleId: null,
    messageId: null,
    key: null,
    via: null,
    groupIds: [],
    productIds: [],
    slot: null,
    possible: false,
    ...partial,
  };
}
