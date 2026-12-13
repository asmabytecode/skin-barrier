import { z } from 'zod';
import { isoDateSchema, isoDateTimeSchema, timeOfDaySchema } from './common';

const reminderSchema = z.object({
  enabled: z.boolean(),
  time: timeOfDaySchema.nullable(),
});

export const settingsSchema = z.object({
  consents: z.object({
    photoToAi: z.object({
      granted: z.boolean(),
      at: isoDateTimeSchema.nullable(),
    }),
  }),
  reminders: z.object({
    am: reminderSchema,
    pm: reminderSchema,
    journal: reminderSchema,
  }),
  galleryAllowed: z.boolean().optional(),
  cycleTrackingVisible: z.boolean(),
  showShavingField: z.boolean(),
  profileSuggestionSnoozedUntil: isoDateSchema.nullable().optional(),
});
export type Settings = z.infer<typeof settingsSchema>;
