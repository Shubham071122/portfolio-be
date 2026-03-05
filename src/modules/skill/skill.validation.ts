import { z } from "zod";
import { SkillCategory } from "../../common/enums/skill-category.enum";

export const createSkillSchema = z.object({
  body: z.object({
    name: z.string().min(2).max(50),
    category: z.nativeEnum(SkillCategory),
    isFeatured: z.boolean().optional(),
  }),
});

export const updateSkillSchema = z.object({
  params: z.object({
    id: z.string().uuid(),
  }),
  body: createSkillSchema.shape.body.partial(),
});

export const getSkillSchema = z.object({
  params: z.object({
    id: z.string().uuid(),
  }),
});
