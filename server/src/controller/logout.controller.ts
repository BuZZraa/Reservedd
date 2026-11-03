import type { Request, Response } from "express";
import { logger } from "../lib/logger.js";
import { clearCookies } from "../utils/cookie.js";

export async function logout(req: Request, res: Response) {
  try {
    clearCookies(res);
    return res.status(200).json({
      success: true,
      message: "Logged out successfully.",
    });
  } catch (error) {
    logger.error(error, "Failed to logout.");
    return res.status(500).json({
      success: false,
      message: "Failed to logout. Please try again later.",
    });
  }
}
