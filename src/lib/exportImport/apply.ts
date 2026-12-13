import type { ExportFile, PersistedState } from '@/types';

export type ImportSummary = {
  exportedAt: string;
  hasProfile: boolean;
  journalCount: number;
  productsCount: number;
  scansCount: number;
  fileConsentGranted: boolean;
};

export function summarizeImport(file: ExportFile): ImportSummary {
  const { data } = file;
  return {
    exportedAt: file.exportedAt,
    hasProfile: data.profile !== null,
    journalCount: data.journal.length,
    productsCount: data.products.length,
    scansCount: data.scans.length,
    fileConsentGranted: data.settings.consents.photoToAi.granted,
  };
}

export function consentsDiffer(current: PersistedState, file: ExportFile): boolean {
  return (
    current.settings.consents.photoToAi.granted !== file.data.settings.consents.photoToAi.granted
  );
}

export function applyImport(
  current: PersistedState,
  file: ExportFile,
  options: { readonly replaceConsents: boolean },
): PersistedState {
  return {
    ...file.data,
    settings: {
      ...file.data.settings,
      consents: options.replaceConsents ? file.data.settings.consents : current.settings.consents,
    },
  };
}
