import { z } from 'zod';
import { idSchema } from './common';
import { observationKindSchema, observationSeveritySchema } from './enums';

export const routineObservationSchema = z.object({
  id: idSchema,
  kind: observationKindSchema,
  severity: observationSeveritySchema,
  templateId: idSchema,
  params: z.record(z.string(), z.array(z.string())),
  relatedProductIds: z.array(idSchema),
  ruleId: idSchema.optional(),
});
export type RoutineObservation = z.infer<typeof routineObservationSchema>;
