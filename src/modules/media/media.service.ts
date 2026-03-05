import prisma from "../../config/prisma";
import { CreateMediaDto } from "./media.types";
import { AppError } from "../../common/utils/app-error";
import { HttpStatus } from "../../common/enums/http-status.enum";

import { uploadToCloudinary } from "../../common/utils/cloudinary";

export class MediaService {
  static async uploadMedia(
    fileBuffer: Buffer,
    userId: string,
    fileName: string,
  ) {
    const cloudinaryResult = await uploadToCloudinary(fileBuffer, "media");

    return await prisma.media.create({
      data: {
        name: fileName,
        url: cloudinaryResult.url,
        type: "IMAGE",
        userId: userId,
      },
    });
  }

  static async getAllMedia() {
    return await prisma.media.findMany({
      orderBy: { createdAt: "desc" },
    });
  }

  static async deleteMedia(id: string) {
    const media = await prisma.media.findUnique({
      where: { id },
    });

    if (!media) {
      throw new AppError(HttpStatus.NOT_FOUND, "Media record not found");
    }

    await prisma.media.delete({
      where: { id },
    });

    return null;
  }
}
