import { z } from 'zod';
import { baseModelSchema } from '../BaseModel';

export const formSchema = baseModelSchema.extend({
  type: z.literal('form'),
});

export type Form = z.infer<typeof formSchema>;