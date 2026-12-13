import type { ProfileAnalysis } from '../profile';
import type { PersonalWarning } from './types';

export function personalWarnings(
  analysis: Pick<ProfileAnalysis, 'restrictions'>,
): PersonalWarning[] {
  const { reactions, avoid, medicalNotes } = analysis.restrictions;
  return [
    ...reactions.map((key): PersonalWarning => ({ kind: 'reaction', key })),
    ...avoid
      .filter((key) => key !== 'none')
      .map((key): PersonalWarning => ({ kind: 'avoid', key })),
    ...medicalNotes.map((key): PersonalWarning => ({ kind: 'medical', key })),
  ];
}
