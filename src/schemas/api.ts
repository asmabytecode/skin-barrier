import { z } from 'zod';

export const API_VERSION = 1;

export const IMAGE_MEDIA_TYPES = ['image/jpeg', 'image/png', 'image/webp'] as const;
export const imageMediaTypeSchema = z.enum(IMAGE_MEDIA_TYPES);
export type ImageMediaType = z.infer<typeof imageMediaTypeSchema>;

export const MAX_IMAGE_BYTES = 1_500_000;

export const analyzeLabelRequestSchema = z.object({
  imageBase64: z.string().min(1),
  mediaType: imageMediaTypeSchema,
});
export type AnalyzeLabelRequest = z.infer<typeof analyzeLabelRequestSchema>;

export const labelReadingSchema = z.object({
  productName: z.string().max(200).nullable(),
  brand: z.string().max(200).nullable(),
  categoryGuess: z.string().max(100).nullable(),
  ingredientsText: z.string().max(10_000).nullable(),
  language: z.string().min(1).max(16),
  confidence: z.number().min(0).max(1),
});
export type LabelReading = z.infer<typeof labelReadingSchema>;

export const analyzeLabelResponseSchema = labelReadingSchema.extend({
  apiVersion: z.literal(API_VERSION),
});
export type AnalyzeLabelResponse = z.infer<typeof analyzeLabelResponseSchema>;

export const API_ERROR_CODES = [
  'BAD_REQUEST',
  'METHOD_NOT_ALLOWED',
  'ORIGIN_NOT_ALLOWED',
  'IMAGE_TOO_LARGE',
  'UNSUPPORTED_FORMAT',
  'NO_INGREDIENTS_FOUND',
  'RATE_LIMITED',
  'INTERNAL',
  'AI_BAD_RESPONSE',
  'AI_UNAVAILABLE',
  'TIMEOUT',
] as const;
export const apiErrorCodeSchema = z.enum(API_ERROR_CODES);
export type ApiErrorCode = z.infer<typeof apiErrorCodeSchema>;

export const apiErrorSchema = z.object({
  error: z.object({
    code: apiErrorCodeSchema,
    message: z.string().max(300),
  }),
});
export type ApiErrorBody = z.infer<typeof apiErrorSchema>;
