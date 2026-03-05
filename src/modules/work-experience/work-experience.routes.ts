import { Router } from "express";
import { WorkExperienceController } from "./work-experience.controller";
import { protect, restrictTo } from "../../common/middleware/auth.middleware";
import { validate } from "../../common/middleware/validate.middleware";
import {
  createWorkExperienceSchema,
  updateWorkExperienceSchema,
} from "./work-experience.validation";
import { UserRole } from "../../common/enums/user-role.enum";

const router = Router();

// Public routes
router.get("/", WorkExperienceController.getAllWorkExperiences);
router.get("/:id", WorkExperienceController.getWorkExperienceById);

// Admin routes
router.use(protect);
router.use(restrictTo(UserRole.ADMIN));

router.post(
  "/",
  validate(createWorkExperienceSchema),
  WorkExperienceController.createWorkExperience,
);
router.patch(
  "/:id",
  validate(updateWorkExperienceSchema),
  WorkExperienceController.updateWorkExperience,
);
router.delete("/:id", WorkExperienceController.deleteWorkExperience);

export default router;
