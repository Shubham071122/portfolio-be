import { Router } from "express";
import { SkillController } from "./skill.controller";
import { protect, restrictTo } from "../../common/middleware/auth.middleware";
import { validate } from "../../common/middleware/validate.middleware";
import {
  createSkillSchema,
  updateSkillSchema,
  getSkillSchema,
} from "./skill.validation";
import { UserRole } from "../../common/enums/user-role.enum";

const router = Router();

// Public routes
router.get("/", SkillController.getAllSkills);
router.get("/featured", SkillController.getFeaturedSkills);

// Admin routes
router.use(protect);
router.use(restrictTo(UserRole.ADMIN));

router.post("/", validate(createSkillSchema), SkillController.createSkill);
router.get("/:id", validate(getSkillSchema), SkillController.getSkillById);
router.patch("/:id", validate(updateSkillSchema), SkillController.updateSkill);
router.delete("/:id", validate(getSkillSchema), SkillController.deleteSkill);

export default router;
