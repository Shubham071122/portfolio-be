import { Request, Response } from "express";
import { SiteSettingsService } from "./site-settings.service";
import { asyncHandler } from "../../common/utils/async-handler";
import { sendResponse } from "../../common/utils/app-response";
import { HttpStatus } from "../../common/enums/http-status.enum";

export class SiteSettingsController {
  static getSettings = asyncHandler(async (req: Request, res: Response) => {
    const settings = await SiteSettingsService.getSettings();
    sendResponse(
      res,
      HttpStatus.OK,
      "Site settings retrieved successfully",
      settings,
    );
  });

  static updateSettings = asyncHandler(async (req: Request, res: Response) => {
    const settings = await SiteSettingsService.updateSettings(req.body);
    sendResponse(
      res,
      HttpStatus.OK,
      "Site settings updated successfully",
      settings,
    );
  });
}
