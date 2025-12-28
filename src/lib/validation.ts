import { z } from "zod";

export const registerSchema = z
  .object({
    email: z.email("Invalid email format"),
    password: z
      .string()
      .min(8, "Password must contain at least 8 characters")
      .max(20, "Password must not exceed 20 characters")
      .regex(/[A-Z]/, "Password must contain atleast one uppercase letter")
      .regex(/[a-z]/, "Password must contain at least one lowercase letter")
      .regex(/[0-9]/, "Password must contain at least one number")
      .regex(
        /[^A-Za-z0-9]/,
        "Password must contain atleast one special character"
      ),
    confirmPassword: z.string().min(1, "Please confirm your password"),
    firstName: z
      .string()
      .min(2, "First name must be at least one character")
      .max(64, "First name must not exceed 64 characters"),
    lastName: z
      .string()
      .min(2, "Last name must be at least one characters")
      .max(64, "Last name must not exceed 64 characters"),
    role: z.enum(["ADMIN", "INSTRUCTOR", "EMPLOYEE"]).optional(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    error: "Passwords do not match",
    path: ["confirmPassword"],
  });

export const loginSchema = z.object({
  email: z.email("Invalid email format"),
  password: z.string().min(1, "Password is required"),
});

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
