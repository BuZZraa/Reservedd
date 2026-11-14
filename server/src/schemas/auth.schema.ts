import { z } from "zod";

export const registerUserSchema = z
  .object({
    fullName: z
      .string()
      .trim()
      .min(2, "Name must be at least 2 characters.")
      .max(50, "Name cannot exceed 50 characters."),

    email: z
      .email("Please enter a valid email address.")
      .max(254, "Email cannot exceed 254 characters."),

    password: z
      .string()
      .min(8, "Password must be at least 8 characters.")
      .max(64, "Password cannot exceed 64 characters.")
      .regex(/[A-Z]/, "Password must contain at least one uppercase letter.")
      .regex(/[a-z]/, "Password must contain at least one lowercase letter.")
      .regex(/[0-9]/, "Password must contain at least one number."),

    reenterPassword: z
      .string()
      .min(8, "Password must be at least 8 characters.")
      .max(64, "Password cannot exceed 64 characters.")
      .regex(/[A-Z]/, "Password must contain at least one uppercase letter.")
      .regex(/[a-z]/, "Password must contain at least one lowercase letter.")
      .regex(/[0-9]/, "Password must contain at least one number."),

    acceptTermsAndConditions: z
      .boolean()
      .refine((value) => value, "You must accept the terms and conditions."),
  })
  .strict()
  .refine((data) => data.password === data.reenterPassword, {
    message: "Passwords do not match.",
    path: ["reenterPassword"],
  });

export const loginUserSchema = z
  .object({
    email: z.email().trim().toLowerCase().max(100),
    password: z.string().min(6).max(64),
  })
  .strict();
