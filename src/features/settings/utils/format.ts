export function formatDate(isoDateOrDateTime: string): string {
  const [year, month, day] = isoDateOrDateTime.slice(0, 10).split('-');
  return `${day ?? ''}.${month ?? ''}.${year ?? ''}`;
}
