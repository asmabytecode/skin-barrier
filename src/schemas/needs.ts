import { z } from 'zod';
import { idSchema } from './common';

export const shoppingNeedSchema = z.object({
  id: idSchema,
  done: z.boolean(),
  dismissed: z.boolean(),
});
export type ShoppingNeed = z.infer<typeof shoppingNeedSchema>;
