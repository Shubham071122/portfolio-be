import { z } from "zod";

export const createThoughtSchema = z.object({
  body: z.object({
    content: z.string().min(5).max(500),
  }),
});

export const updateThoughtSchema = z.object({
  params: z.object({
    id: z.string().uuid(),
  }),
  body: createThoughtSchema.shape.body.partial(),
});

export const getThoughtSchema = z.object({
  params: z.object({
    id: z.string().uuid(),
  }),
});
