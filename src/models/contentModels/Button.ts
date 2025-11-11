import { z } from 'zod';
import { baseModelSchema } from '../BaseModel';

export const buttonSchema = baseModelSchema.extend({
  type: z.literal('button'),
  text: z.string(),
  variant: z.enum(['primary', 'secondary', 'outline', 'ghost']).optional(),
});

export type Button = z.infer<typeof buttonSchema>;

