import prisma from "../../config/prisma";
import {
  CreateWorkExperienceDto,
  UpdateWorkExperienceDto,
} from "./work-experience.types";
import { AppError } from "../../common/utils/app-error";
import { HttpStatus } from "../../common/enums/http-status.enum";

export class WorkExperienceService {
  static async createWorkExperience(data: CreateWorkExperienceDto) {
    const { skillIds, ...expData } = data;

    return await prisma.workExperience.create({
      data: {
        ...expData,
        skills: skillIds
          ? {
              create: skillIds.map((skillId) => ({
                skill: { connect: { id: skillId } },
              })),
            }
          : undefined,
      },
      include: {
        skills: {
          include: {
            skill: true,
          },
        },
      },
    });
  }

  static async getAllWorkExperiences() {
    return await prisma.workExperience.findMany({
      include: {
        skills: {
          include: {
            skill: true,
          },
        },
      },
      orderBy: {
        startDate: "desc",
      },
    });
  }

  static async getWorkExperienceById(id: string) {
    const exp = await prisma.workExperience.findUnique({
      where: { id },
      include: {
        skills: {
          include: {
            skill: true,
          },
        },
      },
    });

    if (!exp) {
      throw new AppError(HttpStatus.NOT_FOUND, "Work experience not found");
    }

    return exp;
  }

  static async updateWorkExperience(id: string, data: UpdateWorkExperienceDto) {
    const { skillIds, ...expData } = data;

    // Verify it exists
    await this.getWorkExperienceById(id);

    return await prisma.workExperience.update({
      where: { id },
      data: {
        ...expData,
        skills: skillIds
          ? {
              deleteMany: {},
              create: skillIds.map((skillId) => ({
                skill: { connect: { id: skillId } },
              })),
            }
          : undefined,
      },
      include: {
        skills: {
          include: {
            skill: true,
          },
        },
      },
    });
  }

  static async deleteWorkExperience(id: string) {
    await this.getWorkExperienceById(id);

    await prisma.workExperience.delete({
      where: { id },
    });

    return null;
  }
}
