import { SkillCategory } from "../../common/enums/skill-category.enum";

export interface CreateSkillDto {
  name: string;
  category: SkillCategory;
  isFeatured?: boolean;
}

export interface UpdateSkillDto extends Partial<CreateSkillDto> {}
