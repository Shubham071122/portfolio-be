import { Request, Response } from "express";
import { ProjectService } from "./project.service";
import { asyncHandler } from "../../common/utils/async-handler";
import { sendResponse } from "../../common/utils/app-response";
import { ProjectStatus } from "../../common/enums/project-status.enum";
import { ProjectQuery } from "./project.types";
import { HttpStatus } from "../../common/enums/http-status.enum";

export class ProjectController {
  static createProject = asyncHandler(async (req: Request, res: Response) => {
    const project = await ProjectService.createProject(req.body);
    sendResponse(
      res,
      HttpStatus.CREATED,
      "Project created successfully",
      project,
    );
  });

  static getAllProjects = asyncHandler(async (req: Request, res: Response) => {
    const query: ProjectQuery = {
      status: req.query.status as ProjectStatus,
      skillId: req.query.skillId as string,
    };
    const projects = await ProjectService.getAllProjects(query);
    sendResponse(
      res,
      HttpStatus.OK,
      "Projects retrieved successfully",
      projects,
    );
  });

  static getProjectById = asyncHandler(async (req: Request, res: Response) => {
    const project = await ProjectService.getProjectById(
      req.params.id as string,
    );
    sendResponse(res, HttpStatus.OK, "Project retrieved successfully", project);
  });

  static updateProject = asyncHandler(async (req: Request, res: Response) => {
    const project = await ProjectService.updateProject(
      req.params.id as string,
      req.body,
    );
    sendResponse(res, HttpStatus.OK, "Project updated successfully", project);
  });

  static deleteProject = asyncHandler(async (req: Request, res: Response) => {
    await ProjectService.deleteProject(req.params.id as string);
    sendResponse(res, HttpStatus.OK, "Project deleted successfully", null);
  });
}
