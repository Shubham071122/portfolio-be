import { Router } from "express";
import { HeroController } from "./hero.controller";
import { protect, restrictTo } from "../../common/middleware/auth.middleware";
import { validate } from "../../common/middleware/validate.middleware";
import { updateHeroSchema } from "./hero.validation";
import { UserRole } from "../../common/enums/user-role.enum";

const router = Router();

// Public routes
router.get("/", HeroController.getHero);

// Admin routes
router.use(protect);
router.use(restrictTo(UserRole.ADMIN));

router.patch("/", validate(updateHeroSchema), HeroController.updateHero);

export default router;
