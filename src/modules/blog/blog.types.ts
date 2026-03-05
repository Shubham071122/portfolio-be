import { BlogStatus } from "../../common/enums/blog-status.enum";

export interface CreateBlogDto {
  title: string;
  slug: string;
  description: string;
  content: string;
  status?: BlogStatus;
  userId: string;
}

export interface UpdateBlogDto extends Partial<Omit<CreateBlogDto, "userId">> {}
