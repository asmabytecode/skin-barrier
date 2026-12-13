import type { ScanStatus } from '@/types';
import type { ProductCoverage } from '../composition';
import type { Draft } from '../types';

const CAUTION_KINDS: ReadonlySet<Draft['kind']> = new Set([
  'ingredient_caution',
  'conflict',
  'duplicate_active',
  'preference_mismatch',
]);

export function decideStatus(
  warnings: readonly Draft[],
  hasComposition: boolean,
  coverage: ProductCoverage,
): ScanStatus {
  if (warnings.some((warning) => warning.kind === 'personal_restriction'))
    return 'personal_warnings';
  if (!hasComposition || !coverage.isSufficient) return 'insufficient_info';
  if (warnings.some((warning) => CAUTION_KINDS.has(warning.kind))) return 'caution';
  return 'may_fit';
}
