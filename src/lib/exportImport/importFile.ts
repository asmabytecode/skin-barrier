import { err, ok, type Result } from '../result';
import { EXPORT_APP, exportFileSchema } from '@/schemas';
import type { ExportFile } from '@/types';

export const IMPORT_MAX_BYTES = 5 * 1024 * 1024;

export type ImportErrorCode =
  | 'WRONG_TYPE'
  | 'TOO_LARGE'
  | 'EMPTY'
  | 'NOT_JSON'
  | 'NOT_SKIN_BARRIER'
  | 'NEWER_VERSION'
  | 'INVALID_DATA';
export type ImportError = { readonly code: ImportErrorCode };

export type FileMeta = { readonly name: string; readonly size: number; readonly type: string };

const JSON_TYPES = new Set(['', 'application/json', 'text/json']);

export function checkImportFile(meta: FileMeta): Result<void, ImportError> {
  if (!meta.name.toLowerCase().endsWith('.json') || !JSON_TYPES.has(meta.type)) {
    return err({ code: 'WRONG_TYPE' });
  }
  if (meta.size > IMPORT_MAX_BYTES) return err({ code: 'TOO_LARGE' });
  if (meta.size === 0) return err({ code: 'EMPTY' });
  return ok(undefined);
}

export type MigrateFn = (data: unknown, fromVersion: number) => unknown;

export type ParseOptions = {
  readonly currentVersion: number;
  readonly migrate: MigrateFn;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export function parseImport(text: string, options: ParseOptions): Result<ExportFile, ImportError> {
  if (text.length > IMPORT_MAX_BYTES) return err({ code: 'TOO_LARGE' });
  if (text.trim() === '') return err({ code: 'EMPTY' });

  let parsed: unknown;
  try {
    parsed = JSON.parse(text);
  } catch {
    return err({ code: 'NOT_JSON' });
  }

  if (!isRecord(parsed) || parsed['app'] !== EXPORT_APP) return err({ code: 'NOT_SKIN_BARRIER' });
  const version = parsed['schemaVersion'];
  if (typeof version !== 'number' || !Number.isInteger(version) || version < 1) {
    return err({ code: 'INVALID_DATA' });
  }
  if (version > options.currentVersion) return err({ code: 'NEWER_VERSION' });

  const migrated =
    version < options.currentVersion ? options.migrate(parsed['data'], version) : parsed['data'];
  const checked = exportFileSchema.safeParse({
    ...parsed,
    schemaVersion: options.currentVersion,
    data: migrated,
  });
  return checked.success ? ok(checked.data) : err({ code: 'INVALID_DATA' });
}
