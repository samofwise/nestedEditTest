import { z } from 'zod';
import { baseModelSchema } from '../BaseModel';

export const dividerSchema = baseModelSchema.extend({
  type: z.literal('divider'),
  orientation: z.enum(['horizontal', 'vertical']).optional(),
});

export type Divider = z.infer<typeof dividerSchema>;

