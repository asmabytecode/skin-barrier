import type { Intensity, JournalEntry } from '@/types';
import { dayStartMs, utcDate, DAY_MS } from './dates';
import { isCalendarDay } from './calendar';
import { SYMPTOM_KEYS, type SymptomKey } from './symptoms';

export const TREND_DAYS = 30;

export type TrendPoint = {
  date: string;
  value: Intensity | null;
};

export type TrendEventKind = 'new_product' | 'routine_change';

export type TrendEvent = {
  date: string;
  kind: TrendEventKind;
  productIds: string[];
  note: string;
};

export function windowDates(endDate: string, days: number = TREND_DAYS): string[] {
  if (!isCalendarDay(endDate) || days < 1) return [];
  const end = dayStartMs(endDate);
  return Array.from({ length: days }, (_, index) => utcDate(end - (days - 1 - index) * DAY_MS));
}

export function trendSeries(
  entries: readonly JournalEntry[],
  symptom: SymptomKey,
  endDate: string,
  days: number = TREND_DAYS,
): TrendPoint[] {
  const byDate = new Map<string, Intensity>();
  for (const entry of entries) {
    const value = entry.symptoms[symptom];
    if (value !== undefined) byDate.set(entry.date, value);
  }
  return windowDates(endDate, days).map((date) => ({ date, value: byDate.get(date) ?? null }));
}

export type TrendRun = { index: number; value: Intensity }[];

export function runsOf(series: readonly TrendPoint[]): TrendRun[] {
  const runs: TrendRun[] = [];
  let run: TrendRun = [];
  series.forEach((point, index) => {
    if (point.value === null) {
      if (run.length > 0) runs.push(run);
      run = [];
    } else {
      run.push({ index, value: point.value });
    }
  });
  if (run.length > 0) runs.push(run);
  return runs;
}

export function recordedDays(series: readonly TrendPoint[]): number {
  return series.filter((point) => point.value !== null).length;
}

export function trendEvents(
  entries: readonly JournalEntry[],
  endDate: string,
  days: number = TREND_DAYS,
): TrendEvent[] {
  const inWindow = new Set(windowDates(endDate, days));
  const products = new Map<string, string[]>();
  const notes = new Map<string, string[]>();
  for (const entry of entries) {
    if (!inWindow.has(entry.date)) continue;
    if (entry.newProductIds.length > 0) {
      const list = products.get(entry.date) ?? [];
      for (const id of entry.newProductIds) if (!list.includes(id)) list.push(id);
      products.set(entry.date, list);
    }
    const note = entry.routineChangeNote?.trim() ?? '';
    if (note !== '') notes.set(entry.date, [...(notes.get(entry.date) ?? []), note]);
  }
  const events: TrendEvent[] = [
    ...[...products].map(([date, productIds]) => ({
      date,
      kind: 'new_product' as const,
      productIds,
      note: '',
    })),
    ...[...notes].map(([date, list]) => ({
      date,
      kind: 'routine_change' as const,
      productIds: [],
      note: list.join('; '),
    })),
  ];
  return events.sort((a, b) =>
    a.date === b.date ? a.kind.localeCompare(b.kind) : a.date < b.date ? -1 : 1,
  );
}

export function mostRecordedSymptom(
  entries: readonly JournalEntry[],
  endDate: string,
  days: number = TREND_DAYS,
): SymptomKey | null {
  let best: SymptomKey | null = null;
  let bestCount = 0;
  for (const key of SYMPTOM_KEYS) {
    const count = recordedDays(trendSeries(entries, key, endDate, days));
    if (count > bestCount) {
      best = key;
      bestCount = count;
    }
  }
  return best;
}
