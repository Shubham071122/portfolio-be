import { Request, Response } from "express";
import { WorkExperienceService } from "./work-experience.service";
import { asyncHandler } from "../../common/utils/async-handler";
import { sendResponse } from "../../common/utils/app-response";
import { HttpStatus } from "../../common/enums/http-status.enum";

export class WorkExperienceController {
  static createWorkExperience = asyncHandler(
    async (req: Request, res: Response) => {
      const experience = await WorkExperienceService.createWorkExperience(
        req.body,
      );
      sendResponse(
        res,
        HttpStatus.CREATED,
        "Work experience created successfully",
        experience,
      );
    },
  );

  static getAllWorkExperiences = asyncHandler(
    async (req: Request, res: Response) => {
      const experiences = await WorkExperienceService.getAllWorkExperiences();
      sendResponse(
        res,
        HttpStatus.OK,
        "Work experiences retrieved successfully",
        experiences,
      );
    },
  );

  static getWorkExperienceById = asyncHandler(
    async (req: Request, res: Response) => {
      const experience = await WorkExperienceService.getWorkExperienceById(
        req.params.id as string,
      );
      sendResponse(
        res,
        HttpStatus.OK,
        "Work experience retrieved successfully",
        experience,
      );
    },
  );

  static updateWorkExperience = asyncHandler(
    async (req: Request, res: Response) => {
      const experience = await WorkExperienceService.updateWorkExperience(
        req.params.id as string,
        req.body,
      );
      sendResponse(
        res,
        HttpStatus.OK,
        "Work experience updated successfully",
        experience,
      );
    },
  );

  static deleteWorkExperience = asyncHandler(
    async (req: Request, res: Response) => {
      await WorkExperienceService.deleteWorkExperience(req.params.id as string);
      sendResponse(
        res,
        HttpStatus.OK,
        "Work experience deleted successfully",
        null,
      );
    },
  );
}
