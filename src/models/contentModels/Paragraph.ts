import { z } from 'zod';
import { baseModelSchema } from '../BaseModel';

export const paragraphSchema = baseModelSchema.extend({
  type: z.literal('paragraph'),
  text: z.string(),
});

export type Paragraph = z.infer<typeof paragraphSchema>;

