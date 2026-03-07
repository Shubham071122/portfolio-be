import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import prisma from "../../config/prisma";
import { AppError } from "../../common/utils/app-error";
import { AuthResponse } from "./user.types";
import { HttpStatus } from "../../common/enums/http-status.enum";
import { sendContactEmail } from "../../common/utils/mail";

export class UserService {
  static async login(email: string, password: string): Promise<AuthResponse> {
    const user = await prisma.user.findUnique({
      where: { email },
    });

    if (!user || !(await bcrypt.compare(password, user.password))) {
      throw new AppError(
        HttpStatus.UNAUTHORIZED,
        "Incorrect email or password",
      );
    }

    const token = jwt.sign(
      { id: user.id, role: user.role },
      process.env.JWT_SECRET!,
      { expiresIn: "24h" },
    );

    const { password: _, ...userWithoutPassword } = user;

    return {
      user: userWithoutPassword,
      token,
    };
  }

  static async register(data: any) {
    const hashedPassword = await bcrypt.hash(data.password, 12);

    return await prisma.user.create({
      data: {
        ...data,
        password: hashedPassword,
      },
      select: {
        id: true,
        email: true,
        role: true,
        createdAt: true,
      },
    });
  }

  static async contact(data: {
    fullName: string;
    email: string;
    subject: string;
    message: string;
  }) {
    return await sendContactEmail(data);
  }
}
