import { z } from "zod";
import { ProjectStatus } from "../../common/enums/project-status.enum";

export const createProjectSchema = z.object({
  body: z.object({
    title: z.string().min(3).max(100),
    description: z.string().min(10),
    thumbnail: z.string().url().optional(),
    liveUrl: z.string().url().optional(),
    gitUrl: z.string().url().optional(),
    beGithubUrl: z.string().url().optional(),
    feGithubUrl: z.string().url().optional(),
    startDate: z.coerce.date().optional(),
    endDate: z.coerce.date().optional(),
    status: z.nativeEnum(ProjectStatus).optional(),
    skillIds: z.array(z.string().uuid()).optional(),
  }),
});

export const updateProjectSchema = z.object({
  params: z.object({
    id: z.string().uuid(),
  }),
  body: createProjectSchema.shape.body.partial(),
});

export const getProjectSchema = z.object({
  params: z.object({
    id: z.string().uuid(),
  }),
});
