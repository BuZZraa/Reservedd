import { z } from "zod";

export const registerUserSchema = z
  .object({
    name: z.string().trim().min(2).max(50),
    email: z.email().trim().toLowerCase().max(100),
    password: z.string().min(6).max(100),
  })
  .strict();

export const loginUserSchema = z
  .object({
    email: z.email().trim().toLowerCase().max(100),
    password: z.string().min(6).max(100),
  })
  .strict();
