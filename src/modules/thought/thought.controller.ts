import { Request, Response } from "express";
import { ThoughtService } from "./thought.service";
import { asyncHandler } from "../../common/utils/async-handler";
import { sendResponse } from "../../common/utils/app-response";
import { HttpStatus } from "../../common/enums/http-status.enum";

export class ThoughtController {
  static createThought = asyncHandler(async (req: Request, res: Response) => {
    const thought = await ThoughtService.createThought(req.body);
    sendResponse(
      res,
      HttpStatus.CREATED,
      "Thought created successfully",
      thought,
    );
  });

  static getAllThoughts = asyncHandler(async (req: Request, res: Response) => {
    const thoughts = await ThoughtService.getAllThoughts();
    sendResponse(
      res,
      HttpStatus.OK,
      "Thoughts retrieved successfully",
      thoughts,
    );
  });

  static updateThought = asyncHandler(async (req: Request, res: Response) => {
    const thought = await ThoughtService.updateThought(
      req.params.id as string,
      req.body,
    );
    sendResponse(res, HttpStatus.OK, "Thought updated successfully", thought);
  });

  static deleteThought = asyncHandler(async (req: Request, res: Response) => {
    await ThoughtService.deleteThought(req.params.id as string);
    sendResponse(res, HttpStatus.OK, "Thought deleted successfully", null);
  });
}
