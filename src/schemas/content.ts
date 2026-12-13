import { z } from 'zod';
import { LIMITS, contentMetaShape, idSchema } from './common';
import {
  avoidPrefSchema,
  baseTypeSchema,
  conditionSchema,
  frequencySchema,
  goalSchema,
  observationKindSchema,
  productCategorySchema,
  reactionGroupSchema,
  slotSchema,
} from './enums';

const text = z.string().max(LIMITS.longText).nullable();

export const ingredientSchema = z.object({
  ...contentMetaShape,
  inci: z.string().min(1).max(LIMITS.shortText),
  nameUk: text,
  aliases: z.array(z.string().min(1).max(LIMITS.shortText)),
  groups: z.array(idSchema),
  category: text,
  purpose: text,
  properties: z.array(z.string().max(LIMITS.shortText)),
  cautions: z.array(z.object({ conditions: z.array(conditionSchema), text })),
  usage: text,
  knownInteractions: z.array(idSchema),
  supports: z.array(z.string().max(LIMITS.shortText)),
  plainWhat: text.optional(),
  plainCaution: text.optional(),
});
export type Ingredient = z.infer<typeof ingredientSchema>;

export const ingredientGroupSchema = z.object({
  ...contentMetaShape,
  nameUk: text,
  description: text,
  patterns: z.array(z.string().min(1).max(LIMITS.shortText)),
  active: z.boolean().optional(),
});
export type IngredientGroup = z.infer<typeof ingredientGroupSchema>;

const compatRefSchema = z.object({
  kind: z.enum(['ingredient', 'group']),
  id: idSchema,
});
export type CompatRef = z.infer<typeof compatRefSchema>;

export const compatibilityRuleSchema = z.object({
  ...contentMetaShape,
  a: compatRefSchema,
  b: compatRefSchema,
  level: z.enum(['caution', 'info']),
  escalateWhen: z
    .object({
      conditions: z.array(conditionSchema),
      reactions: z.array(reactionGroupSchema),
    })
    .optional(),
  sameSlotOnly: z.boolean(),
  explanation: text,
  timingAdvice: text,
  priority: z.number().int(),
});
export type CompatibilityRule = z.infer<typeof compatibilityRuleSchema>;

export const skinRecommendationSchema = z.object({
  ...contentMetaShape,
  target: z.object({
    baseTypes: z.array(baseTypeSchema),
    conditions: z.array(conditionSchema),
  }),
  title: text,
  text,
  lookFor: z
    .array(
      z.object({
        label: z.string().min(1).max(LIMITS.shortText),
        reactionGroup: reactionGroupSchema.nullable(),
      }),
    )
    .default([]),
  avoid: z.array(z.string().min(1).max(LIMITS.shortText)).default([]),
});
export type SkinRecommendation = z.infer<typeof skinRecommendationSchema>;

export const skinTypeInfoSchema = z.object({
  ...contentMetaShape,
  baseType: baseTypeSchema.nullable(),
  nameUk: text,
  description: text,
});
export type SkinTypeInfo = z.infer<typeof skinTypeInfoSchema>;

export const conditionInfoSchema = z.object({
  ...contentMetaShape,
  condition: conditionSchema.nullable(),
  nameUk: text,
  description: text,
});
export type ConditionInfo = z.infer<typeof conditionInfoSchema>;

export const productCategoryInfoSchema = z.object({
  ...contentMetaShape,
  category: productCategorySchema.nullable(),
  nameUk: text,
  description: text,
});
export type ProductCategoryInfo = z.infer<typeof productCategoryInfoSchema>;

export const safetyMessageSchema = z.object({
  ...contentMetaShape,
  level: z.enum(['emergency', 'see_doctor', 'note']),
  text,
});
export type SafetyMessage = z.infer<typeof safetyMessageSchema>;

const showIfSchema = z
  .object({
    questionId: idSchema,
    anyOf: z.array(idSchema).min(1).optional(),
    noneOf: z.array(idSchema).min(1).optional(),
  })
  .refine((rule) => rule.anyOf !== undefined || rule.noneOf !== undefined, {
    message: 'showIf needs anyOf or noneOf',
  });

export const questionOptionSchema = z.object({
  id: idSchema,
  label: text,
  description: text,
  exclusive: z.boolean(),
  proposed: z.boolean(),
  hasText: z.boolean(),
  showIf: showIfSchema.nullable().default(null),
});
export type QuestionOption = z.infer<typeof questionOptionSchema>;

export const questionSchema = z.object({
  ...contentMetaShape,
  type: z.enum(['single', 'multi', 'text']),
  text,
  description: text,
  required: z.boolean(),
  options: z.array(questionOptionSchema),
  showIf: showIfSchema.nullable(),
});
export type Question = z.infer<typeof questionSchema>;

export const routineStepInfoSchema = z.object({
  ...contentMetaShape,
  kind: z.enum(['base', 'optional']),
  category: productCategorySchema,
  slots: z.array(slotSchema),
  title: text,
  purpose: text,
  frequency: frequencySchema.nullable(),
  lookFor: z.array(idSchema),
  goals: z.array(goalSchema),
  reactionGroups: z.array(reactionGroupSchema),
  avoidTags: z.array(avoidPrefSchema),
  antiAging: z.boolean(),
});
export type RoutineStepInfo = z.infer<typeof routineStepInfoSchema>;

export const observationTemplateSchema = z.object({
  ...contentMetaShape,
  kind: observationKindSchema,
  text,
  why: text,
});
export type ObservationTemplate = z.infer<typeof observationTemplateSchema>;

export const disclaimerSchema = z.object({
  ...contentMetaShape,
  text: z.string().min(1).max(LIMITS.longText),
});
export type Disclaimer = z.infer<typeof disclaimerSchema>;

export const chipCategorySchema = z.object({
  ...contentMetaShape,
  list: z.enum(['look_for', 'avoid']),
  title: z.string().min(1).max(LIMITS.name),
  labels: z.array(z.string().min(1).max(LIMITS.name)),
});

export const contentBundleSchema = z.object({
  questionnaire: z.array(questionSchema),
  skinTypes: z.array(skinTypeInfoSchema),
  conditions: z.array(conditionInfoSchema),
  recommendations: z.array(skinRecommendationSchema),
  ingredientGroups: z.array(ingredientGroupSchema),
  ingredients: z.array(ingredientSchema),
  compatRules: z.array(compatibilityRuleSchema),
  safetyMessages: z.array(safetyMessageSchema),
  productCategories: z.array(productCategoryInfoSchema),
  routineSteps: z.array(routineStepInfoSchema),
  observationTemplates: z.array(observationTemplateSchema),
  chipCategories: z.array(chipCategorySchema),
});
export type ContentBundle = z.infer<typeof contentBundleSchema>;
