import type { ParsedIngredient, Product } from '@/types';
import type { ProductCoverage } from '../composition';
import type { Draft } from '../types';
import { isPossible, newDraft } from '../types';

export type LimitationCode =
  | 'no_composition'
  | 'low_coverage'
  | 'unrecognized_items'
  | 'possible_matches'
  | 'concentrations_unknown'
  | 'concentrations_declared'
  | 'no_guarantee';

function limit(code: LimitationCode, extra: Partial<Draft> = {}): Draft {
  return newDraft({ kind: 'incomplete_data', key: code, ...extra });
}

export function limitations(
  product: Pick<Product, 'declaredConcentrations'>,
  items: readonly ParsedIngredient[],
  coverage: ProductCoverage,
): Draft[] {
  const drafts: Draft[] = [];
  if (items.length === 0) {
    drafts.push(limit('no_composition'));
  } else {
    if (!coverage.isSufficient) drafts.push(limit('low_coverage'));
    const unknown = items.filter((item) => item.matchType === 'unknown').length;
    if (unknown > 0) drafts.push(limit('unrecognized_items'));
    const possible = items.filter(isPossible).length;
    if (possible > 0) drafts.push(limit('possible_matches'));
    const declared = (product.declaredConcentrations ?? []).length > 0;
    drafts.push(limit(declared ? 'concentrations_declared' : 'concentrations_unknown'));
  }
  drafts.push(limit('no_guarantee'));
  return drafts;
}
