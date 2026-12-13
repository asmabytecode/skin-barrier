const two = (value: number) => String(value).padStart(2, '0');

export function localDate(nowMs: number): string {
  const date = new Date(nowMs);
  return `${date.getFullYear()}-${two(date.getMonth() + 1)}-${two(date.getDate())}`;
}

export function dayAsDate(isoDate: string): Date {
  const [year, month, day] = isoDate.split('-').map(Number);
  return new Date(year ?? 1970, (month ?? 1) - 1, day ?? 1, 12);
}

export function longDay(isoDate: string): string {
  return dayAsDate(isoDate).toLocaleDateString('uk-UA', {
    weekday: 'short',
    day: 'numeric',
    month: 'long',
  });
}

export function weekdayShort(isoDate: string): string {
  return dayAsDate(isoDate).toLocaleDateString('uk-UA', { weekday: 'short' });
}

export function monthName(year: number, month: number): string {
  return new Date(year, month - 1, 1, 12).toLocaleDateString('uk-UA', { month: 'long' });
}

export function pluralForm(count: number): 'one' | 'few' | 'many' {
  const lastTwo = count % 100;
  const last = count % 10;
  if (lastTwo >= 11 && lastTwo <= 14) return 'many';
  if (last === 1) return 'one';
  if (last >= 2 && last <= 4) return 'few';
  return 'many';
}
