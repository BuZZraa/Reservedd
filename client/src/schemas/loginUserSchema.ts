import z from "zod";

export const loginUserSchema = z
  .object({
    email: z
      .email("Please enter a valid email address.")
      .max(254, "Email cannot exceed 254 characters."),

    password: z
      .string()
      .min(1, "Password is required.")
      .max(64, "Password cannot exceed 64 characters."),
  })
  .strict();