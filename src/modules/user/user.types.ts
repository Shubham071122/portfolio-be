import { UserRole } from "@prisma/client";

export interface UserResponse {
  id: string;
  email: string;
  role: UserRole;
  createdAt: Date;
}

export interface AuthResponse {
  user: UserResponse;
  token: string;
}
