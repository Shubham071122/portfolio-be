import { Router } from "express";
import { ProjectController } from "./project.controller";
import { validate } from "../../common/middleware/validate.middleware";
import {
  createProjectSchema,
  updateProjectSchema,
  getProjectSchema,
} from "./project.validation";
import { protect, restrictTo } from "../../common/middleware/auth.middleware";
import { UserRole } from "@prisma/client";

const router = Router();

// Public routes
router.get("/", ProjectController.getAllProjects);
router.get(
  "/:id",
  validate(getProjectSchema),
  ProjectController.getProjectById,
);

// Admin routes
router.use(protect);
router.use(restrictTo(UserRole.ADMIN));

router.post(
  "/",
  validate(createProjectSchema),
  ProjectController.createProject,
);
router.patch(
  "/:id",
  validate(updateProjectSchema),
  ProjectController.updateProject,
);
router.delete(
  "/:id",
  validate(getProjectSchema),
  ProjectController.deleteProject,
);

export default router;
