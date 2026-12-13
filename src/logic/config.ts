export const MIN_INGREDIENTS = 5;
export const MAX_UNKNOWN_RATIO = 0.4;
export const MAX_PARSED_ITEMS = 300;

export const FUZZY_MIN_LENGTH = 5;
export const FUZZY_SHORT_DISTANCE = 1;
export const FUZZY_LONG_FROM = 9;
export const FUZZY_LONG_DISTANCE = 2;
export const MAX_SUGGESTIONS = 3;

export type InciConfig = {
  minIngredients: number;
  maxUnknownRatio: number;
  maxParsedItems: number;
  fuzzyMinLength: number;
  fuzzyShortDistance: number;
  fuzzyLongFrom: number;
  fuzzyLongDistance: number;
  maxSuggestions: number;
};

export const DEFAULT_INCI_CONFIG: InciConfig = {
  minIngredients: MIN_INGREDIENTS,
  maxUnknownRatio: MAX_UNKNOWN_RATIO,
  maxParsedItems: MAX_PARSED_ITEMS,
  fuzzyMinLength: FUZZY_MIN_LENGTH,
  fuzzyShortDistance: FUZZY_SHORT_DISTANCE,
  fuzzyLongFrom: FUZZY_LONG_FROM,
  fuzzyLongDistance: FUZZY_LONG_DISTANCE,
  maxSuggestions: MAX_SUGGESTIONS,
};

export function fuzzyDistanceFor(length: number, config: InciConfig = DEFAULT_INCI_CONFIG): number {
  if (length < config.fuzzyMinLength) return 0;
  return length >= config.fuzzyLongFrom ? config.fuzzyLongDistance : config.fuzzyShortDistance;
}

export const MANY_ACTIVES_IN_SLOT = 2;

export type RoutineConfig = {
  manyActivesInSlot: number;
};

export const DEFAULT_ROUTINE_CONFIG: RoutineConfig = {
  manyActivesInSlot: MANY_ACTIVES_IN_SLOT,
};

export const JOURNAL_WINDOW_DAYS = 14;
export const JOURNAL_MIN_ENTRIES = 4;
export const JOURNAL_MIN_INTENSITY = 2;
export const JOURNAL_SNOOZE_DAYS = 7;

export type JournalConfig = {
  windowDays: number;
  minEntries: number;
  minIntensity: number;
  snoozeDays: number;
};

export const DEFAULT_JOURNAL_CONFIG: JournalConfig = {
  windowDays: JOURNAL_WINDOW_DAYS,
  minEntries: JOURNAL_MIN_ENTRIES,
  minIntensity: JOURNAL_MIN_INTENSITY,
  snoozeDays: JOURNAL_SNOOZE_DAYS,
};

export const DIARY_EVENING_FROM_HOUR = 15;
