import { Request, Response } from "express";
import { UserService } from "./user.service";
import { asyncHandler } from "../../common/utils/async-handler";
import { sendResponse } from "../../common/utils/app-response";
import { HttpStatus } from "../../common/enums/http-status.enum";

export class UserController {
  static login = asyncHandler(async (req: Request, res: Response) => {
    const { email, password } = req.body;
    const result = await UserService.login(email, password);
    sendResponse(res, HttpStatus.OK, "Login successful", result);
  });

  static register = asyncHandler(async (req: Request, res: Response) => {
    const user = await UserService.register(req.body);
    sendResponse(res, HttpStatus.CREATED, "User registered successfully", user);
  });

  static contact = asyncHandler(async (req: Request, res: Response) => {
    await UserService.contact(req.body);
    sendResponse(res, HttpStatus.OK, "Message sent successfully");
  });
}
