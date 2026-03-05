import { Request, Response } from "express";
import { HeroService } from "./hero.service";
import { asyncHandler } from "../../common/utils/async-handler";
import { sendResponse } from "../../common/utils/app-response";
import { HttpStatus } from "../../common/enums/http-status.enum";

export class HeroController {
  static getHero = asyncHandler(async (req: Request, res: Response) => {
    const hero = await HeroService.getHero();
    sendResponse(res, HttpStatus.OK, "Hero data retrieved successfully", hero);
  });

  static updateHero = asyncHandler(async (req: Request, res: Response) => {
    const hero = await HeroService.updateHero(req.body);
    sendResponse(res, HttpStatus.OK, "Hero data updated successfully", hero);
  });
}
