import { z } from 'zod';
import { baseModelSchema } from '../BaseModel';

export const linkSchema = baseModelSchema.extend({
  type: z.literal('link'),
  text: z.string(),
  href: z.string(),
  target: z.enum(['_blank', '_self', '_parent', '_top']).optional(),
});

export type Link = z.infer<typeof linkSchema>;

