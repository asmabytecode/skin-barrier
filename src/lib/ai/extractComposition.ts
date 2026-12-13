const WORD = '(?:ingredients|ngredients|składniki|skladniki|inci)';
const BEFORE_WATER = new RegExp(`${WORD}[^:\\n]{0,20}?:?\\s*(?=(?:aqua|water)\\b)`, 'i');
const WITH_COLON = new RegExp(`${WORD}[^:\\n]{0,20}:`, 'gi');
const MIN_ITEMS = 3;
const AFTER_LIST = new RegExp(
  '(?<!\\p{L})(?:made in|how to use|directions|warnings?|caution|distributed by|manufactured|' +
    'best before|www\\.|https?:|spos[oó]b (?:u[żz]ycia|stosowania)|przechowywa[ćc]|producent|' +
    'wyprodukowano|kraj pochodzenia|najlepiej zu[żz]y[ćc]|ostrze[żz]eni[ae])',
  'iu',
);

export function extractComposition(read: string): string | null {
  const found = BEFORE_WATER.exec(read) ?? [...read.matchAll(WITH_COLON)].at(-1);
  let text = (found ? read.slice(found.index + found[0].length) : read)
    .replace(/-\n/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  if (found) text = text.split(AFTER_LIST, 1).join('').trim();
  const items = text.split(/[,;]/).filter((part) => /\p{L}{3}/u.test(part));
  return found || items.length >= MIN_ITEMS ? text || null : null;
}
