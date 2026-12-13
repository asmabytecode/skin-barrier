import { t, type MessageKey } from '@/i18n';
import { conditionName, shownConditions, type ProfileAnalysis } from '@/logic/profile';
import type { ContentBundle, Mode, SkinProfile } from '@/types';
import { typeLabel } from './labels';
import { avoidChips, lookForChips, recommendationsFor } from './resultSummary';

export const PRIORITY_KEYS: Record<Mode, MessageKey> = {
  emergency: 'profile.priorityDoctor',
  see_doctor: 'profile.priorityDoctor',
  barrier_first: 'profile.priorityBarrier',
  standard: 'profile.priorityStandard',
};

const AVOID_CHIP_KEYS: Partial<Record<string, MessageKey>> = {
  acids: 'profile.avoidChip.acids',
  retinoids: 'profile.avoidChip.retinoids',
  fragrance_essential_oils: 'profile.avoidChip.fragrance_essential_oils',
  preservatives_alcohol: 'profile.avoidChip.preservatives_alcohol',
  other: 'profile.avoidChip.other',
  silicones: 'profile.avoidChip.silicones',
  sulfates: 'profile.avoidChip.sulfates',
  parabens: 'profile.avoidChip.parabens',
  alcohol: 'profile.avoidChip.alcohol',
  comedogenic_oils: 'profile.avoidChip.comedogenic_oils',
};

export type ChipGroup = { title: string; labels: string[] };

export type ProfileSummary = {
  typeName: string;
  conditions: { id: string; label: string }[];
  restrictions: string[];
  lookFor: string[];
  avoid: string[];
  lookForGroups: ChipGroup[];
  avoidGroups: ChipGroup[];
  priorityKey: MessageKey;
};

export function summarizeProfile(
  profile: SkinProfile,
  analysis: ProfileAnalysis,
  bundle: ContentBundle,
): ProfileSummary {
  const restrictionIds = [
    ...new Set<string>([...analysis.restrictions.reactions, ...analysis.restrictions.avoid]),
  ];
  const restrictions = restrictionIds.flatMap((id) => {
    if (id === 'other' && profile.reactionOtherText) return [profile.reactionOtherText];
    const key = AVOID_CHIP_KEYS[id];
    return key ? [t(key)] : [];
  });
  const recommendations = recommendationsFor(analysis.textBlocks, bundle.recommendations);
  const lookFor = lookForChips(
    recommendations,
    analysis.restrictions.reactions,
    analysis.minorMode,
  );
  const avoid = avoidChips(restrictions, recommendations);
  const group = (labels: string[], list: 'look_for' | 'avoid'): ChipGroup[] => {
    const left = new Set(labels);
    const groups = bundle.chipCategories
      .filter((category) => category.list === list)
      .flatMap((category) => {
        const own = labels.filter((label) => left.has(label) && category.labels.includes(label));
        own.forEach((label) => left.delete(label));
        return own.length > 0 ? [{ title: category.title, labels: own }] : [];
      });
    return left.size > 0
      ? [...groups, { title: t('profile.otherGroup'), labels: [...left] }]
      : groups;
  };
  return {
    lookForGroups: group(lookFor, 'look_for'),
    avoidGroups: [
      ...(restrictions.length > 0
        ? [{ title: t('profile.ownLimits'), labels: avoid.filter((l) => restrictions.includes(l)) }]
        : []),
      ...group(
        avoid.filter((label) => !restrictions.includes(label)),
        'avoid',
      ),
    ],
    typeName: typeLabel(bundle, profile.baseType),
    conditions: shownConditions(profile.conditions).map((id) => ({
      id,
      label: conditionName(bundle, id) ?? t('common.contentPending'),
    })),
    restrictions,
    lookFor,
    avoid,
    priorityKey: PRIORITY_KEYS[analysis.mode],
  };
}

export function shortDate(iso: string | number, withYear = true): string {
  const date = new Date(iso);
  const two = (value: number) => String(value).padStart(2, '0');
  const day = `${two(date.getDate())}.${two(date.getMonth() + 1)}`;
  return withYear ? `${day}.${date.getFullYear()}` : day;
}
