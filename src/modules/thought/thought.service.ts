import prisma from "../../config/prisma";
import { CreateThoughtDto, UpdateThoughtDto } from "./thought.types";
import { AppError } from "../../common/utils/app-error";
import { HttpStatus } from "../../common/enums/http-status.enum";

export class ThoughtService {
  static async createThought(data: CreateThoughtDto) {
    return await prisma.thought.create({
      data,
    });
  }

  static async getAllThoughts() {
    return await prisma.thought.findMany({
      orderBy: { createdAt: "desc" },
    });
  }

  static async updateThought(id: string, data: UpdateThoughtDto) {
    await this.getThoughtById(id);

    return await prisma.thought.update({
      where: { id },
      data,
    });
  }

  static async deleteThought(id: string) {
    await this.getThoughtById(id);

    await prisma.thought.delete({
      where: { id },
    });

    return null;
  }

  static async getThoughtById(id: string) {
    const thought = await prisma.thought.findUnique({
      where: { id },
    });

    if (!thought) {
      throw new AppError(HttpStatus.NOT_FOUND, "Thought not found");
    }

    return thought;
  }
}
