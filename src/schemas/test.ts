import { z } from 'zod';
import { LIMITS, idSchema, isoDateTimeSchema } from './common';

export const answerValueSchema = z.union([
  z.string().max(LIMITS.shortText),
  z.array(z.string().max(LIMITS.shortText)),
]);
export type AnswerValue = z.infer<typeof answerValueSchema>;

export const testAnswersSchema = z.record(idSchema, answerValueSchema);
export type TestAnswers = z.infer<typeof testAnswersSchema>;

export const testDraftSchema = z.object({
  answers: testAnswersSchema,
  currentQuestionId: idSchema.nullable(),
  startedAt: isoDateTimeSchema.nullable(),
  updatedAt: isoDateTimeSchema.nullable(),
});
export type TestDraft = z.infer<typeof testDraftSchema>;
