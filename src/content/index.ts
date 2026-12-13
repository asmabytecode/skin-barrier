import disclaimerFile from './data/disclaimer.json';

export { loadBundledContent } from './bundled';
export { loadContent, describeContentError } from './loader';
export type { ContentLoadError, ContentLoadResult } from './loader';
export { applyContentPolicy, isVisible } from './policy';
export { APP_VERSION, CONTENT_UPDATED_AT, CONTENT_VERSION } from './version';

export const disclaimer = disclaimerFile;
