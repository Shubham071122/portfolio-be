import { Router } from "express";
import { MediaController } from "./media.controller";
import { protect, restrictTo } from "../../common/middleware/auth.middleware";
import { validate } from "../../common/middleware/validate.middleware";
import { createMediaSchema } from "./media.validation";
import { UserRole } from "../../common/enums/user-role.enum";

import { upload } from "../../common/middleware/upload.middleware";

const router = Router();

// Admin routes
router.use(protect);
router.use(restrictTo(UserRole.ADMIN));

router.get("/", MediaController.getMediaList);
router.post("/", upload.single("file"), MediaController.uploadMedia);
router.delete("/:id", MediaController.deleteMedia);

export default router;
