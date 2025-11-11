import { z } from 'zod';
import { baseModelSchema } from "./BaseModel";

// Create a schema that allows extra properties beyond baseModelSchema
const baseModelWithExtras = baseModelSchema.catchall(z.any());

export const sectionSchema = baseModelSchema.extend({
  type: z.literal('section'),
  columns: z.array(z.array(baseModelWithExtras)),
});

export type Section = z.infer<typeof sectionSchema>;
