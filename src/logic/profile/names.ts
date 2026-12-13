import type { BaseType, ContentBundle } from '@/types';

export function skinTypeName(
  content: Pick<ContentBundle, 'skinTypes'>,
  baseType: BaseType,
): string | null {
  const name = content.skinTypes.find((item) => item.baseType === baseType)?.nameUk;
  return name ?? null;
}

export function conditionName(
  content: Pick<ContentBundle, 'conditions'>,
  condition: string,
): string | null {
  const name = content.conditions.find((item) => item.condition === condition)?.nameUk;
  return name ?? null;
}

export function shownConditions<T extends string>(conditions: readonly T[]): T[] {
  return conditions.filter(
    (condition) => !(condition === 'reactive' && conditions.some((item) => item === 'sensitive')),
  );
}
