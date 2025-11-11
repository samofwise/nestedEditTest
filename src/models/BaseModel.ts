import { z } from "zod";

export const baseModelSchema = z.object({
  id: z.string(),
  type: z.string(),
  className: z.string().optional(),
});

export type BaseModel = z.infer<typeof baseModelSchema>;