import { EXPORT_APP } from '@/schemas';
import type { ExportFile, PersistedState } from '@/types';

export function createExport(
  data: PersistedState,
  schemaVersion: number,
  nowMs: number,
): ExportFile {
  return { app: EXPORT_APP, schemaVersion, exportedAt: new Date(nowMs).toISOString(), data };
}

export function serializeExport(file: ExportFile): string {
  return JSON.stringify(file, null, 2);
}

export function exportFileName(nowMs: number): string {
  return `${EXPORT_APP}-${new Date(nowMs).toISOString().slice(0, 10)}.json`;
}
