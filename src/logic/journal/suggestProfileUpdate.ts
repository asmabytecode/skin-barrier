import { DEFAULT_JOURNAL_CONFIG, type JournalConfig } from '../config';
import type { Condition, JournalEntry, SkinProfile } from '@/types';
import { daysAgo } from './dates';
import { SYMPTOM_CONDITION, SYMPTOM_KEYS, type SymptomKey } from './symptoms';

export type ProfileUpdateSuggestion = {
  symptoms: SymptomKey[];
  conditions: Condition[];
};

export function isInWindow(date: string, nowMs: number, windowDays: number): boolean {
  const ago = daysAgo(date, nowMs);
  return ago >= -1 && ago < windowDays;
}

export function suggestProfileUpdate(
  entries: readonly JournalEntry[],
  profile: SkinProfile | null,
  now: number,
  config: JournalConfig = DEFAULT_JOURNAL_CONFIG,
): ProfileUpdateSuggestion | null {
  if (!profile) return null;
  const recent = entries.filter((entry) => isInWindow(entry.date, now, config.windowDays));

  const symptoms = SYMPTOM_KEYS.filter((key) => {
    const condition = SYMPTOM_CONDITION[key];
    if (condition === null || profile.conditions.includes(condition)) return false;
    const marked = recent.filter((entry) => (entry.symptoms[key] ?? 0) >= config.minIntensity);
    return marked.length >= config.minEntries;
  });
  if (symptoms.length === 0) return null;

  const conditions: Condition[] = [];
  for (const key of symptoms) {
    const condition = SYMPTOM_CONDITION[key];
    if (condition !== null && !conditions.includes(condition)) conditions.push(condition);
  }
  return { symptoms, conditions };
}

export function isSuggestionSnoozed(
  snoozedUntil: string | null | undefined,
  today: string,
): boolean {
  return snoozedUntil !== null && snoozedUntil !== undefined && today < snoozedUntil;
}
