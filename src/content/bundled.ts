import type { ContentPolicy } from '@/schemas';
import { loadContent, type ContentLoadResult } from './loader';

const bundledFiles = import.meta.glob('./data/*.json', { eager: true, import: 'default' });

export function loadBundledContent(policy: ContentPolicy): ContentLoadResult {
  const raw: Record<string, unknown> = {};
  for (const [path, value] of Object.entries(bundledFiles)) {
    raw[path.replace('./data/', '')] = value;
  }
  return loadContent(raw, policy);
}
