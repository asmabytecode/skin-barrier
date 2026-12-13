import type { Goal } from '@/types';
import type { ProfileAnalysis } from './types';

export function effectiveGoals(
  goals: readonly Goal[],
  analysis: Pick<ProfileAnalysis, 'minorMode'>,
): Goal[] {
  return goals.filter((goal) => !(analysis.minorMode && goal === 'anti_aging'));
}
