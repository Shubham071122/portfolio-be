import { Router } from "express";
import { AboutController } from "./about.controller";
import { protect, restrictTo } from "../../common/middleware/auth.middleware";
import { validate } from "../../common/middleware/validate.middleware";
import { updateAboutSchema } from "./about.validation";
import { UserRole } from "../../common/enums/user-role.enum";

const router = Router();

// Public routes
router.get("/", AboutController.getAbout);

// Admin routes
router.use(protect);
router.use(restrictTo(UserRole.ADMIN));

router.patch("/", validate(updateAboutSchema), AboutController.updateAbout);

export default router;
