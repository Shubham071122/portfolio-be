export interface CreateThoughtDto {
  content: string;
}

export interface UpdateThoughtDto extends Partial<CreateThoughtDto> {}
