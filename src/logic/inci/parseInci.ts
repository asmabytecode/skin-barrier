import { DEFAULT_INCI_CONFIG, type InciConfig } from '../config';
import { normalizeText } from './normalizeText';
import type { ParsedItem, ParseResult, ParseWarningCode } from './types';

const PREFIX = /(?<![\p{L}\p{N}])(?:ingredients?|inci|composition|склад|состав)\s*:/giu;
const CONCENTRATION = /\d+(?:[.,]\d+)?(?:\s*[-–]\s*\d+(?:[.,]\d+)?)?\s*%/u;
const OPENERS: Readonly<Record<string, string>> = { '(': ')', '[': ']', '{': '}' };
const CLOSERS = new Set(Object.values(OPENERS));

type Pair = { open: number; close: number };

function findPairs(text: string): Pair[] {
  const stack: { char: string; index: number }[] = [];
  const pairs: Pair[] = [];
  for (let index = 0; index < text.length; index += 1) {
    const char = text.charAt(index);
    if (char in OPENERS) {
      stack.push({ char, index });
    } else if (CLOSERS.has(char)) {
      const top = stack[stack.length - 1];
      if (top && OPENERS[top.char] === char) {
        stack.pop();
        pairs.push({ open: top.index, close: index });
      }
    }
  }
  return pairs.sort((x, y) => x.open - y.open);
}

function outerPairs(pairs: readonly Pair[]): Pair[] {
  const result: Pair[] = [];
  let end = -1;
  for (const pair of pairs) {
    if (pair.open > end) {
      result.push(pair);
      end = pair.close;
    }
  }
  return result;
}

function insideMask(text: string): boolean[] {
  const mask = new Array<boolean>(text.length).fill(false);
  for (const pair of findPairs(text)) {
    for (let index = pair.open; index <= pair.close; index += 1) mask[index] = true;
  }
  return mask;
}

function isDecimalComma(text: string, index: number): boolean {
  return (
    text.charAt(index) === ',' &&
    /\d/u.test(text.charAt(index - 1)) &&
    /\d/u.test(text.charAt(index + 1))
  );
}

function splitTopLevel(text: string, delimiters: ReadonlySet<string>): string[] {
  const mask = insideMask(text);
  const parts: string[] = [];
  let start = 0;
  for (let index = 0; index < text.length; index += 1) {
    if (!mask[index] && delimiters.has(text.charAt(index)) && !isDecimalComma(text, index)) {
      parts.push(text.slice(start, index));
      start = index + 1;
    }
  }
  parts.push(text.slice(start));
  return parts;
}

const ITEM_DELIMITERS = new Set([',', ';', '\n', '\r', '•', '·']);
const INNER_DELIMITERS = new Set([',', ';']);

function wordCount(text: string): number {
  return text.split(/\s+/u).filter(Boolean).length;
}

function pickList(text: string): { list: string; multiple: boolean } {
  const prefixes = [...text.matchAll(PREFIX)];
  const first = prefixes[0];
  if (!first) return { list: text, multiple: false };
  const second = prefixes[1];
  const from = (first.index ?? 0) + first[0].length;
  const to = second?.index ?? text.length;
  return { list: text.slice(from, to), multiple: prefixes.length > 1 };
}

const LEADING_MARKER = /^(?:\s*(?:[-–—]\s+|[•·]\s*|\*\s+))+/u;
const FOOTNOTE_AFTER_PERIOD = /\.\s*\*/u;

type Cleaned =
  { kind: 'item'; raw: string; last: boolean } | { kind: 'footnote' } | { kind: 'empty' };

function cleanPiece(piece: string): Cleaned {
  let text = piece.replace(LEADING_MARKER, '').trim();
  if (text === '') return { kind: 'empty' };
  if (text.startsWith('*') && wordCount(text) >= 2) return { kind: 'footnote' };
  const cut = text.search(FOOTNOTE_AFTER_PERIOD);
  if (cut >= 0) text = text.slice(0, cut);
  const last = cut >= 0;
  text = text
    .replace(/\*+/gu, '')
    .replace(/[.\s]+$/u, '')
    .trim();
  return text === '' ? { kind: 'empty' } : { kind: 'item', raw: text, last };
}

function collectNames(text: string): { outside: string; names: string[] } {
  const pairs = outerPairs(findPairs(text));
  let outside = '';
  let cursor = 0;
  const inner: string[] = [];
  for (const pair of pairs) {
    outside += `${text.slice(cursor, pair.open)} `;
    cursor = pair.close + 1;
    inner.push(text.slice(pair.open + 1, pair.close));
  }
  outside += text.slice(cursor);

  const names: string[] = [];
  for (const part of outside.split('/')) names.push(part);
  for (const content of inner) {
    for (const piece of splitTopLevel(content, INNER_DELIMITERS)) {
      names.push(...collectNames(piece).names);
    }
  }
  return { outside, names };
}

function parseItem(raw: string, position: number): ParsedItem | null {
  const match = CONCENTRATION.exec(raw);
  const declaredConcentration = match ? match[0].trim() : null;
  const withoutConcentration = match ? raw.replace(CONCENTRATION, ' ') : raw;

  const { outside, names } = collectNames(withoutConcentration);
  const normalized: string[] = [];
  for (const name of names) {
    const value = normalizeText(name);
    if (value !== '' && !normalized.includes(value)) normalized.push(value);
  }
  const [name, ...altNames] = normalized;
  if (name === undefined) return null;
  return {
    position,
    raw,
    name,
    altNames,
    fullName: normalizeText(outside) || name,
    declaredConcentration,
  };
}

export function parseInci(text: string, config: InciConfig = DEFAULT_INCI_CONFIG): ParseResult {
  const warnings: ParseWarningCode[] = [];
  const { list, multiple } = pickList(text);
  if (multiple) warnings.push('multiple_lists_detected');

  const items: ParsedItem[] = [];
  for (const piece of splitTopLevel(list, ITEM_DELIMITERS)) {
    const cleaned = cleanPiece(piece);
    if (cleaned.kind === 'footnote') break;
    if (cleaned.kind === 'empty') continue;
    const item = parseItem(cleaned.raw, items.length + 1);
    if (item) items.push(item);
    if (cleaned.last) break;
  }

  if (items.length > config.maxParsedItems) warnings.push('too_long');
  return { items, warnings };
}
