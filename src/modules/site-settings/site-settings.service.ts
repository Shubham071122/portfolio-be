import prisma from "../../config/prisma";
import { UpdateSiteSettingsDto } from "./site-settings.types";

export class SiteSettingsService {
  static async getSettings() {
    let settings = await prisma.siteSettings.findFirst();

    if (!settings) {
      settings = await prisma.siteSettings.create({
        data: {
          footerText: "© 2024 My Portfolio",
        },
      });
    }

    return settings;
  }

  static async updateSettings(data: UpdateSiteSettingsDto) {
    const settings = await this.getSettings();

    return await prisma.siteSettings.update({
      where: { id: settings.id },
      data,
    });
  }
}
