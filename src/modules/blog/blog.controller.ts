import { Request, Response } from "express";
import { BlogService } from "./blog.service";
import { asyncHandler } from "../../common/utils/async-handler";
import { sendResponse } from "../../common/utils/app-response";
import { HttpStatus } from "../../common/enums/http-status.enum";
import { AuthRequest } from "../../common/middleware/auth.middleware";

export class BlogController {
  static createBlog = asyncHandler(async (req: AuthRequest, res: Response) => {
    const blog = await BlogService.createBlog({
      ...req.body,
      userId: req.user!.id,
    });
    sendResponse(res, HttpStatus.CREATED, "Blog created successfully", blog);
  });

  static getPublishedBlogs = asyncHandler(
    async (req: Request, res: Response) => {
      const blogs = await BlogService.getPublishedBlogs();
      sendResponse(
        res,
        HttpStatus.OK,
        "Published blogs retrieved successfully",
        blogs,
      );
    },
  );

  static adminListBlogs = asyncHandler(async (req: Request, res: Response) => {
    const blogs = await BlogService.adminListBlogs();
    sendResponse(res, HttpStatus.OK, "All blogs retrieved successfully", blogs);
  });

  static getBlogBySlug = asyncHandler(async (req: Request, res: Response) => {
    const blog = await BlogService.getBlogBySlug(req.params.slug as string);
    sendResponse(res, HttpStatus.OK, "Blog retrieved successfully", blog);
  });

  static updateBlog = asyncHandler(async (req: Request, res: Response) => {
    const blog = await BlogService.updateBlog(
      req.params.id as string,
      req.body,
    );
    sendResponse(res, HttpStatus.OK, "Blog updated successfully", blog);
  });

  static deleteBlog = asyncHandler(async (req: Request, res: Response) => {
    await BlogService.deleteBlog(req.params.id as string);
    sendResponse(res, HttpStatus.OK, "Blog deleted successfully", null);
  });

  static archiveBlog = asyncHandler(async (req: Request, res: Response) => {
    const blog = await BlogService.archiveBlog(req.params.id as string);
    sendResponse(res, HttpStatus.OK, "Blog archived successfully", blog);
  });

  static getBlogById = asyncHandler(async (req: Request, res: Response) => {
    const blog = await BlogService.getBlogById(req.params.id as string);
    sendResponse(res, HttpStatus.OK, "Blog retrieved successfully", blog);
  });

  static searchBlogs = asyncHandler(async (req: Request, res: Response) => {
    const { q, tag } = req.query;
    const blogs = await BlogService.searchBlogs(q as string, tag as string);
    sendResponse(res, HttpStatus.OK, "Blogs retrieved successfully", blogs);
  });
}
