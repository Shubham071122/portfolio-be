import prisma from "../../config/prisma";
import { UpdateHeroDto } from "./hero.types";

export class HeroService {
  static async getHero() {
    let hero = await prisma.hero.findFirst();

    if (!hero) {
      hero = await prisma.hero.create({
        data: {
          title: "My Portfolio",
          subtitle: "Welcome to my space",
        },
      });
    }

    return hero;
  }

  static async updateHero(data: UpdateHeroDto) {
    const hero = await this.getHero();

    return await prisma.hero.update({
      where: { id: hero.id },
      data,
    });
  }
}
