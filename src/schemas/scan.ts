import { z } from 'zod';
import { LIMITS, idSchema, isoDateTimeSchema } from './common';
import {
  goalSchema,
  matchTypeSchema,
  observationKindSchema,
  scanStatusSchema,
  slotSchema,
} from './enums';
import { productSchema } from './product';

export const matchedIngredientSchema = z.object({
  raw: z.string().min(1).max(LIMITS.shortText),
  position: z.number().int().min(0).default(0),
  ingredientId: idSchema.nullable(),
  groupIds: z.array(idSchema).default([]),
  matchType: matchTypeSchema,
  confirmed: z.boolean().default(true),
});
export type MatchedIngredient = z.infer<typeof matchedIngredientSchema>;

export const observationSchema = z.object({
  id: idSchema,
  kind: observationKindSchema,
  ingredientIds: z.array(idSchema),
  ruleId: idSchema.nullable(),
  messageId: idSchema.nullable(),
  key: z.string().max(LIMITS.id).nullable().default(null),
  via: z.enum(['group', 'ingredient', 'text']).nullable().default(null),
  groupIds: z.array(idSchema).default([]),
  productIds: z.array(idSchema).default([]),
  slot: slotSchema.nullable().default(null),
  possible: z.boolean().default(false),
});
export type Observation = z.infer<typeof observationSchema>;

export const benefitSchema = z.object({
  ingredientId: idSchema,
  goal: goalSchema,
});
export type Benefit = z.infer<typeof benefitSchema>;

export const coverageSchema = z.object({
  total: z.number().int().min(0),
  recognized: z.number().int().min(0),
  unknownRatio: z.number().min(0).max(1),
  isSufficient: z.boolean(),
});

export const scanResultSchema = z.object({
  id: idSchema,
  productSnapshot: productSchema,
  checkedAt: isoDateTimeSchema,
  status: scanStatusSchema,
  matched: z.array(matchedIngredientSchema),
  warnings: z.array(observationSchema),
  unknown: z.array(z.string().max(LIMITS.shortText)),
  insufficientInfo: z.array(observationSchema),
  benefits: z.array(benefitSchema).default([]),
  coverage: coverageSchema.default({
    total: 0,
    recognized: 0,
    unknownRatio: 0,
    isSufficient: false,
  }),
  profileRevision: z.number().int().min(1),
});
export type ScanResult = z.infer<typeof scanResultSchema>;
