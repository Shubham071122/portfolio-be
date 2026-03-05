import { z } from "zod";

export const updateAboutSchema = z.object({
  body: z.object({
    content: z.string().min(50).optional(),
    bioPhoto: z.string().url().optional().or(z.literal("")),
  }),
});
