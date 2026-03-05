export interface CreateWorkExperienceDto {
  company: string;
  position: string;
  startDate: Date;
  endDate?: Date;
  description: string;
  location?: string;
  isCurrent?: boolean;
  linkedinUrl?: string;
  websiteUrl?: string;
  thumbnailUrl?: string;
  skillIds?: string[];
}

export interface UpdateWorkExperienceDto extends Partial<CreateWorkExperienceDto> {}
