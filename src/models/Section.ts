import { z } from 'zod';
import { baseModelSchema } from "./BaseModel";

const baseModelWithExtras = baseModelSchema.catchall(z.any());

export const sectionSchema = baseModelSchema.extend({
  type: z.literal('section'),
  backgroundColor: z.string().optional(),
  columns: z.array(z.array(baseModelWithExtras)),
});

export type Section = z.infer<typeof sectionSchema>;
