import type { Product, Routine, ScanResult, SkinProfile } from '@/types';
import type { ProfileAnalysis } from '../profile';
import type { AnalyzeContent } from '../analyze';

export type PriceInput = {
  a: number | null;
  b: number | null;
  currency: string | null;
};

export type CompareInput = {
  a: Product;
  b: Product;
  prices?: PriceInput;
  idA: string;
  idB: string;
  profile: SkinProfile;
  analysis: Pick<ProfileAnalysis, 'restrictions' | 'minorMode'>;
  routines: readonly Routine[];
  products: readonly Product[];
  content: AnalyzeContent;
  now: number;
};

export type Similarity =
  'likely_similar_function' | 'partially' | 'different' | 'insufficient_info';

export type PriceDifference = {
  amount: number;
  currency: string;
  cheaper: 'a' | 'b' | 'equal';
};

export type CompareResult = {
  sameCategory: boolean;
  sharedGroupIds: string[];
  onlyAGroupIds: string[];
  onlyBGroupIds: string[];
  sharedActiveGroupIds: string[];
  sharedIngredientIds: string[];
  onlyAIngredientIds: string[];
  onlyBIngredientIds: string[];
  a: ScanResult;
  b: ScanResult;
  priceDifference?: PriceDifference;
  similarity: Similarity;
};
