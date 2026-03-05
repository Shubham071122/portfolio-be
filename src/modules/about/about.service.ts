import prisma from "../../config/prisma";
import { UpdateAboutDto } from "./about.types";

export class AboutService {
  static async getAbout() {
    let about = await prisma.about.findFirst();

    if (!about) {
      about = await prisma.about.create({
        data: {
          content: "Tell us about yourself...",
        },
      });
    }

    return about;
  }

  static async updateAbout(data: UpdateAboutDto) {
    const about = await this.getAbout();

    return await prisma.about.update({
      where: { id: about.id },
      data,
    });
  }
}
