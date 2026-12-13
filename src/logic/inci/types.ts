import type { MatchType } from '@/schemas';

export type ParseWarningCode = 'multiple_lists_detected' | 'too_long';

export type ParsedItem = {
  position: number;
  raw: string;
  name: string;
  altNames: string[];
  fullName: string;
  declaredConcentration: string | null;
};

export type ParseResult = {
  items: ParsedItem[];
  warnings: ParseWarningCode[];
};

export type MatchedItem = {
  item: ParsedItem;
  matchType: Exclude<MatchType, 'unknown'>;
  ingredientId: string | null;
  groupIds: string[];
  matchedName: string;
  needsConfirmation: boolean;
  distance: number;
};

export type UnknownItem = {
  item: ParsedItem;
  suggestions: string[];
};

export type NormalizeResult = {
  matched: MatchedItem[];
  unknown: UnknownItem[];
};

export type Coverage = {
  total: number;
  recognized: number;
  unknownRatio: number;
  isSufficient: boolean;
};
