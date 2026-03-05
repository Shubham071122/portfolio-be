import { Request, Response } from "express";
import { AboutService } from "./about.service";
import { asyncHandler } from "../../common/utils/async-handler";
import { sendResponse } from "../../common/utils/app-response";
import { HttpStatus } from "../../common/enums/http-status.enum";

export class AboutController {
  static getAbout = asyncHandler(async (req: Request, res: Response) => {
    const about = await AboutService.getAbout();
    sendResponse(res, HttpStatus.OK, "About data retrieved successfully", about);
  });

  static updateAbout = asyncHandler(async (req: Request, res: Response) => {
    const about = await AboutService.updateAbout(req.body);
    sendResponse(res, HttpStatus.OK, "About data updated successfully", about);
  });
}
