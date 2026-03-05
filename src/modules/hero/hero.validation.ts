import { z } from "zod";

export const updateHeroSchema = z.object({
  body: z.object({
    title: z.string().min(5).max(100).optional(),
    subtitle: z.string().min(10).max(255).optional(),
    bgImage: z.string().url().optional().or(z.literal("")),
  }),
});
