import prisma from "../../config/prisma";
import { CreateSkillDto, UpdateSkillDto } from "./skill.types";
import { AppError } from "../../common/utils/app-error";
import { HttpStatus } from "../../common/enums/http-status.enum";

export class SkillService {
  static async createSkill(data: CreateSkillDto) {
    const existingSkill = await prisma.skill.findUnique({
      where: { name: data.name },
    });

    if (existingSkill) {
      throw new AppError(
        HttpStatus.CONFLICT,
        "Skill with this name already exists",
      );
    }

    return await prisma.skill.create({
      data,
    });
  }

  static async getAllSkills() {
    return await prisma.skill.findMany({
      orderBy: { name: "asc" },
    });
  }

  static async getFeaturedSkills() {
    return await prisma.skill.findMany({
      where: { isFeatured: true },
      orderBy: { name: "asc" },
    });
  }

  static async updateSkill(id: string, data: UpdateSkillDto) {
    await this.getSkillById(id);

    return await prisma.skill.update({
      where: { id },
      data,
    });
  }

  static async deleteSkill(id: string) {
    await this.getSkillById(id);

    await prisma.skill.delete({
      where: { id },
    });

    return null;
  }

  static async getSkillById(id: string) {
    const skill = await prisma.skill.findUnique({
      where: { id },
    });

    if (!skill) {
      throw new AppError(HttpStatus.NOT_FOUND, "Skill not found");
    }

    return skill;
  }
}
