import { ProjectStatus } from "../../common/enums/project-status.enum";

export interface CreateProjectDto {
  title: string;
  description: string;
  thumbnail?: string;
  liveUrl?: string;
  gitUrl?: string;
  beGithubUrl?: string;
  feGithubUrl?: string;
  startDate?: Date;
  endDate?: Date;
  status?: ProjectStatus;
  skillIds?: string[];
}

export interface UpdateProjectDto extends Partial<CreateProjectDto> {}

export interface ProjectQuery {
  status?: ProjectStatus;
  skillId?: string;
}
