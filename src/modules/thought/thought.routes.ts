import { Router } from "express";
import { ThoughtController } from "./thought.controller";
import { protect, restrictTo } from "../../common/middleware/auth.middleware";
import { validate } from "../../common/middleware/validate.middleware";
import { createThoughtSchema, updateThoughtSchema } from "./thought.validation";
import { UserRole } from "../../common/enums/user-role.enum";

const router = Router();

// Public routes
router.get("/", ThoughtController.getAllThoughts);

// Admin routes
router.use(protect);
router.use(restrictTo(UserRole.ADMIN));

router.post(
  "/",
  validate(createThoughtSchema),
  ThoughtController.createThought,
);
router.patch(
  "/:id",
  validate(updateThoughtSchema),
  ThoughtController.updateThought,
);
router.delete("/:id", ThoughtController.deleteThought);

export default router;
