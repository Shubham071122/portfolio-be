import { z } from "zod";

export const createMediaSchema = z.object({
  body: z.object({
    name: z.string().min(2).max(100),
    url: z.string().url(),
    type: z.string().min(2).max(50),
  }),
});

export const getMediaSchema = z.object({
  params: z.object({
    id: z.string().uuid(),
  }),
});
