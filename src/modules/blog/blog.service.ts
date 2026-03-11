import prisma from "../../config/prisma";
import { CreateBlogDto, UpdateBlogDto } from "./blog.types";
import { BlogStatus } from "@prisma/client";
import { AppError } from "../../common/utils/app-error";
import { HttpStatus } from "../../common/enums/http-status.enum";

export class BlogService {
  static async createBlog(data: CreateBlogDto) {
    const existingBlog = await prisma.blog.findUnique({
      where: { slug: data.slug },
    });

    if (existingBlog) {
      throw new AppError(
        HttpStatus.CONFLICT,
        "Blog with this slug already exists",
      );
    }

    return await prisma.blog.create({
      data,
      include: {
        user: {
          select: {
            id: true,
            email: true,
            role: true,
          },
        },
      },
    });
  }

  static async getPublishedBlogs() {
    return await prisma.blog.findMany({
      where: { status: BlogStatus.PUBLISHED },
      select: {
        id: true,
        title: true,
        slug: true,
        description: true,
        thumbnail: true,
        hashtags: true,
        createdAt: true,
        user: {
          select: {
            id: true,
            email: true,
          },
        },
      },
      orderBy: { createdAt: "desc" },
    });
  }

  static async adminListBlogs() {
    return await prisma.blog.findMany({
      include: {
        user: {
          select: {
            id: true,
            email: true,
            role: true,
          },
        },
      },
      orderBy: { createdAt: "desc" },
    });
  }

  static async getBlogBySlug(slug: string) {
    const blog = await prisma.blog.findUnique({
      where: { slug },
      include: {
        user: {
          select: {
            id: true,
            email: true,
            role: true,
          },
        },
      },
    });

    if (!blog) {
      throw new AppError(HttpStatus.NOT_FOUND, "Blog not found");
    }

    return blog;
  }

  static async updateBlog(id: string, data: UpdateBlogDto) {
    // If slug is changing, verify it's not taken
    if (data.slug) {
      const existingDraft = await prisma.blog.findUnique({
        where: { slug: data.slug },
      });

      if (existingDraft && existingDraft.id !== id) {
        throw new AppError(
          HttpStatus.CONFLICT,
          "Another blog already has this slug",
        );
      }
    }

    return await prisma.blog.update({
      where: { id },
      data,
    });
  }

  static async deleteBlog(id: string) {
    await prisma.blog.delete({
      where: { id },
    });
    return null;
  }

  static async getBlogById(id: string) {
    const blog = await prisma.blog.findUnique({
      where: { id },
      include: {
        user: {
          select: {
            id: true,
            email: true,
            role: true,
          },
        },
      },
    });

    if (!blog) {
      throw new AppError(HttpStatus.NOT_FOUND, "Blog not found");
    }

    return blog;
  }

  static async archiveBlog(id: string) {
    const blog = await prisma.blog.findUnique({ where: { id } });
    if (!blog) {
      throw new AppError(HttpStatus.NOT_FOUND, "Blog not found");
    }

    return await prisma.blog.update({
      where: { id },
      data: { status: BlogStatus.ARCHIVED },
    });
  }

  static async searchBlogs(q?: string, tag?: string) {
    const where: any = {
      status: BlogStatus.PUBLISHED,
    };

    if (q) {
      where.OR = [
        { title: { contains: q, mode: "insensitive" } },
        { description: { contains: q, mode: "insensitive" } },
      ];
    }

    if (tag) {
      where.hashtags = {
        has: tag,
      };
    }

    return await prisma.blog.findMany({
      where,
      select: {
        id: true,
        title: true,
        slug: true,
        description: true,
        thumbnail: true,
        hashtags: true,
        createdAt: true,
        user: {
          select: {
            id: true,
            email: true,
          },
        },
      },
      orderBy: { createdAt: "desc" },
    });
  }
}
