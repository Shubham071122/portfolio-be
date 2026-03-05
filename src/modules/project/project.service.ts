import prisma from "../../config/prisma";
import {
  CreateProjectDto,
  UpdateProjectDto,
  ProjectQuery,
} from "./project.types";
import { AppError } from "../../common/utils/app-error";
import { HttpStatus } from "../../common/enums/http-status.enum";

export class ProjectService {
  static async createProject(data: CreateProjectDto) {
    const { skillIds, ...projectData } = data;

    return await prisma.project.create({
      data: {
        ...projectData,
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

  static async getAllProjects(query: ProjectQuery) {
    const { status, skillId } = query;

    return await prisma.project.findMany({
      where: {
        status: status || undefined,
        skills: skillId
          ? {
              some: {
                skillId,
              },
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
      orderBy: {
        createdAt: "desc",
      },
    });
  }

  static async getProjectById(id: string) {
    const project = await prisma.project.findUnique({
      where: { id },
      include: {
        skills: {
          include: {
            skill: true,
          },
        },
      },
    });

    if (!project) {
      throw new AppError(HttpStatus.NOT_FOUND, "Project not found");
    }

    return project;
  }

  static async updateProject(id: string, data: UpdateProjectDto) {
    const { skillIds, ...projectData } = data;

    // Check if project exists
    await this.getProjectById(id);

    return await prisma.project.update({
      where: { id },
      data: {
        ...projectData,
        skills: skillIds
          ? {
              deleteMany: {}, // Remove existing relations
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

  static async deleteProject(id: string) {
    await this.getProjectById(id);

    await prisma.project.delete({
      where: { id },
    });

    return null;
  }
}
