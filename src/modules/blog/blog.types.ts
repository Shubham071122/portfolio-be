import { BlogStatus } from "@prisma/client";

export interface CreateBlogDto {
  title: string;
  slug: string;
  description: string;
  thumbnail?: string;
  content: string;
  hashtags?: string[];
  status?: BlogStatus;
  userId: string;
}

export interface UpdateBlogDto extends Partial<Omit<CreateBlogDto, "userId">> {}
