import { Request, Response } from "express";
import { logger } from "../lib/logger.js";
import {
  checkUserExists,
  registerFailedAttempts,
  resetLoginAttempts,
} from "../repository/user.repository.js";
import { isAccountLocked } from "../utils/helpers.js";
import bcrypt from "bcrypt";
import { setAuthCookies } from "../utils/cookie.js";

export async function login(req: Request, res: Response) {
  try {
    const { email, password } = req.body;
    const user = await checkUserExists(email);
    if (!user) {
      return res.status(401).json({ message: "Invalid email or password." });
    }

    if (isAccountLocked(user.lock_until)) {
      return res
        .status(429)
        .json({ message: "Too many login attempts. Please try again later." });
    }

    const validatePassword = await bcrypt.compare(password, user.password_hash);
    if (!validatePassword) {
      const lockUntil = await registerFailedAttempts(
        email,
        user?.login_attempts,
      );

      if (isAccountLocked(lockUntil)) {
        return res.status(429).json({
          message: "Too many login attempts. Please try again later.",
        });
      }

      return res.status(401).json({ message: "Invalid email or password." });
    }

    await resetLoginAttempts(email);
    setAuthCookies(res, {
      id: user.id,
      role: user.role,
    });
    return res.status(200).json({
      success: true,
      message: "User logged in successfully.",
      user: {
        id: user.id,
        role: user.role,
        name: user.name
      },
    });
  } catch (error) {
    logger.error(error, "Login Failed!");
    return res.status(500).json({
      success: false,
      message: "Failed to login. Please try again later.",
    });
  }
}
