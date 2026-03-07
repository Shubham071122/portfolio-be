import { z } from "zod";

export const loginSchema = z.object({
  body: z.object({
    email: z.string().email(),
    password: z.string().min(6),
  }),
});

export const registerSchema = z.object({
  body: z.object({
    email: z.string().email(),
    password: z.string().min(6),
    role: z.enum(["ADMIN", "EDITOR"]).optional(),
  }),
});

export const contactFormSchema = z.object({
  body: z.object({
    fullName: z.string().min(2),
    email: z.string().email(),
    subject: z.string().min(2),
    message: z.string().min(5),
  }),
});
