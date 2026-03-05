import { Request, Response } from "express";
import { SkillService } from "./skill.service";
import { asyncHandler } from "../../common/utils/async-handler";
import { sendResponse } from "../../common/utils/app-response";
import { HttpStatus } from "../../common/enums/http-status.enum";

export class SkillController {
  static createSkill = asyncHandler(async (req: Request, res: Response) => {
    const skill = await SkillService.createSkill(req.body);
    sendResponse(res, HttpStatus.CREATED, "Skill created successfully", skill);
  });

  static getAllSkills = asyncHandler(async (req: Request, res: Response) => {
    const skills = await SkillService.getAllSkills();
    sendResponse(res, HttpStatus.OK, "Skills retrieved successfully", skills);
  });

  static getFeaturedSkills = asyncHandler(
    async (req: Request, res: Response) => {
      const skills = await SkillService.getFeaturedSkills();
      sendResponse(
        res,
        HttpStatus.OK,
        "Featured skills retrieved successfully",
        skills,
      );
    },
  );

  static updateSkill = asyncHandler(async (req: Request, res: Response) => {
    const skill = await SkillService.updateSkill(
      req.params.id as string,
      req.body,
    );
    sendResponse(res, HttpStatus.OK, "Skill updated successfully", skill);
  });

  static deleteSkill = asyncHandler(async (req: Request, res: Response) => {
    await SkillService.deleteSkill(req.params.id as string);
    sendResponse(res, HttpStatus.OK, "Skill deleted successfully", null);
  });

  static getSkillById = asyncHandler(async (req: Request, res: Response) => {
    const skill = await SkillService.getSkillById(req.params.id as string);
    sendResponse(res, HttpStatus.OK, "Skill retrieved successfully", skill);
  });
}
