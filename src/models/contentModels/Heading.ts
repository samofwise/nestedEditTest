import { z } from 'zod';
import { baseModelSchema } from '../BaseModel';

export const headingSchema = baseModelSchema.extend({
  type: z.literal('heading'),
  level: z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4), z.literal(5), z.literal(6)]),
  text: z.string(),
});

export type Heading = z.infer<typeof headingSchema>;

