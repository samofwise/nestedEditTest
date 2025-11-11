import { z } from 'zod';
import { baseModelSchema } from '../BaseModel';

export const imageSchema = baseModelSchema.extend({
  type: z.literal('image'),
  src: z.string(),
  alt: z.string(),
  width: z.number().optional(),
  height: z.number().optional(),
});

export type Image = z.infer<typeof imageSchema>;

