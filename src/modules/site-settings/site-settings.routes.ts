import { Router } from "express";
import { SiteSettingsController } from "./site-settings.controller";
import { protect, restrictTo } from "../../common/middleware/auth.middleware";
import { validate } from "../../common/middleware/validate.middleware";
import { updateSiteSettingsSchema } from "./site-settings.validation";
import { UserRole } from "../../common/enums/user-role.enum";

const router = Router();

// Public routes
router.get("/", SiteSettingsController.getSettings);

// Admin routes
router.use(protect);
router.use(restrictTo(UserRole.ADMIN));

router.patch(
  "/",
  validate(updateSiteSettingsSchema),
  SiteSettingsController.updateSettings,
);

export default router;
