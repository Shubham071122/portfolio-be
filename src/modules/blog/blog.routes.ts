import { Router } from "express";
import { BlogController } from "./blog.controller";
import { protect, restrictTo } from "../../common/middleware/auth.middleware";
import { validate } from "../../common/middleware/validate.middleware";
import {
  createBlogSchema,
  updateBlogSchema,
  searchBlogSchema,
} from "./blog.validation";
import { UserRole } from "../../common/enums/user-role.enum";

const router = Router();

// Public routes
router.get("/", BlogController.getPublishedBlogs);
router.get("/search", validate(searchBlogSchema), BlogController.searchBlogs);
router.get("/:slug", BlogController.getBlogBySlug);

// Admin routes
router.use(protect);
router.use(restrictTo(UserRole.ADMIN));

router.get("/admin/list", BlogController.adminListBlogs);
router.get("/admin/:id", BlogController.getBlogById);
router.post("/", validate(createBlogSchema), BlogController.createBlog);
router.patch("/:id", validate(updateBlogSchema), BlogController.updateBlog);
router.patch("/archive/:id", BlogController.archiveBlog);
router.delete("/:id", BlogController.deleteBlog);

export default router;
