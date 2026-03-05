import { Response } from "express";
import { MediaService } from "./media.service";
import { asyncHandler } from "../../common/utils/async-handler";
import { sendResponse } from "../../common/utils/app-response";
import { HttpStatus } from "../../common/enums/http-status.enum";
import { AuthRequest } from "../../common/middleware/auth.middleware";
import { AppError } from "../../common/utils/app-error";

export class MediaController {
  static uploadMedia = asyncHandler(async (req: AuthRequest, res: Response) => {
    if (!req.file) {
      throw new AppError(HttpStatus.BAD_REQUEST, "No image file provided");
    }

    const { buffer, originalname } = req.file;

    const media = await MediaService.uploadMedia(
      buffer,
      req.user!.id,
      originalname,
    );

    sendResponse(
      res,
      HttpStatus.CREATED,
      "Image uploaded successfully to Cloudinary",
      media,
    );
  });

  static getMediaList = asyncHandler(
    async (req: AuthRequest, res: Response) => {
      const media = await MediaService.getAllMedia();
      sendResponse(
        res,
        HttpStatus.OK,
        "Media list retrieved successfully",
        media,
      );
    },
  );

  static deleteMedia = asyncHandler(async (req: AuthRequest, res: Response) => {
    await MediaService.deleteMedia(req.params.id as string);
    sendResponse(res, HttpStatus.OK, "Media record deleted successfully", null);
  });
}
