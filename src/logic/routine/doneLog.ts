import type { RoutineLog, Slot } from '@/types';

export function doneStepIds(logs: readonly RoutineLog[], date: string, slot: Slot): string[] {
  return logs.find((entry) => entry.date === date && entry.slot === slot)?.doneStepIds ?? [];
}

export function markStep(
  logs: readonly RoutineLog[],
  date: string,
  slot: Slot,
  stepId: string,
  done: boolean,
): RoutineLog {
  const current = doneStepIds(logs, date, slot).filter((id) => id !== stepId);
  return { date, slot, doneStepIds: done ? [...current, stepId] : current };
}
