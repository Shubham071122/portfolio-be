import { z } from "zod";
import { BlogStatus } from "@prisma/client";

export const createBlogSchema = z.object({
  body: z.object({
    title: z.string().min(5).max(100),
    slug: z
      .string()
      .min(5)
      .max(100)
      .regex(
        /^[a-z0-9-]+$/,
        "Slug must be lowercase alphanumeric with hyphens",
      ),
    description: z.string().min(10).max(255),
    thumbnail: z.string().url().optional(),
    content: z.string().min(20),
    hashtags: z.array(z.string()).optional(),
    status: z.nativeEnum(BlogStatus).optional(),
  }),
});

export const updateBlogSchema = z.object({
  params: z.object({
    id: z.string().uuid(),
  }),
  body: createBlogSchema.shape.body.partial(),
});

export const getProjectSchema = z.object({
  params: z.object({
    slug: z.string(),
  }),
});

export const searchBlogSchema = z.object({
  query: z.object({
    q: z.string().optional(),
    tag: z.string().optional(),
  }),
});
