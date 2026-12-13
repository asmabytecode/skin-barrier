import { z } from 'zod';
import { isoDateTimeSchema } from './common';
import { persistedStateSchema } from './persisted';

export const EXPORT_APP = 'skin-barrier';

export const exportFileSchema = z.object({
  app: z.literal(EXPORT_APP),
  schemaVersion: z.number().int().min(1),
  exportedAt: isoDateTimeSchema,
  data: persistedStateSchema,
});
export type ExportFile = z.infer<typeof exportFileSchema>;
