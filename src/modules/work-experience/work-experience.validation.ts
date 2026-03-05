import { z } from "zod";

export const createWorkExperienceSchema = z.object({
  body: z.object({
    company: z.string().min(2).max(100),
    position: z.string().min(2).max(100),
    startDate: z.coerce.date(),
    endDate: z.coerce.date().optional(),
    description: z.string().min(10),
    location: z.string().optional(),
    isCurrent: z.boolean().optional(),
    linkedinUrl: z.string().url().optional().or(z.literal("")),
    websiteUrl: z.string().url().optional().or(z.literal("")),
    thumbnailUrl: z.string().url().optional().or(z.literal("")),
    skillIds: z.array(z.string().uuid()).optional(),
  }),
});

export const updateWorkExperienceSchema = z.object({
  params: z.object({
    id: z.string().uuid(),
  }),
  body: createWorkExperienceSchema.shape.body.partial(),
});

export const getWorkExperienceSchema = z.object({
  params: z.object({
    id: z.string().uuid(),
  }),
});
