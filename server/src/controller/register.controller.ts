import type { Request, Response } from "express";
import { logger } from "../lib/logger.js";
import { checkUserExists, registerUser } from "../repository/user.repository.js";
import bcrypt from "bcrypt";

export async function register(req: Request, res: Response) {
  try {
    const { fullName, email, password } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    const userExists = await checkUserExists(email);
    if (userExists) {
      return res
        .status(409)
        .json({
          success: false,
          message: "An account with this email already exists.",
        });
    }

    await registerUser(fullName, email, hashedPassword);
    return res
      .status(201)
      .json({ success: true, message: "Account created successfully." });
  } catch (error) {
    logger.error(error, "Failed to register user.");
    return res.status(500).json({
      success: false,
      message: "Couldn't register user. Please try again later.",
    });
  }
}
