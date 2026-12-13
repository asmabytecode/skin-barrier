export const DAY_MS = 86_400_000;

export function dayStartMs(date: string): number {
  return Date.parse(`${date}T00:00:00Z`);
}

export function utcDate(nowMs: number): string {
  return new Date(nowMs).toISOString().slice(0, 10);
}

export function dateAfter(nowMs: number, days: number): string {
  return utcDate(nowMs + days * DAY_MS);
}

export function daysAgo(date: string, nowMs: number): number {
  return Math.floor((nowMs - dayStartMs(date)) / DAY_MS);
}
