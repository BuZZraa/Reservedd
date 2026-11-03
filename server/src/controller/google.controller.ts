import type { Request, Response } from "express";
import { logger } from "../lib/logger.js";
import { getGoogleAuthUrl } from "../lib/google.js";

export async function google(req: Request,res: Response) {
  try {
    const googleAuthUrl = getGoogleAuthUrl();
    res.redirect(googleAuthUrl);
  } catch (error) {
    logger.error(
      error,
      "Failed to sign in with google. Please try again later.",
    );
    return res.status(500).json({
      success: false,
      message: "Failed to sign in with google. Please try again later.",
    });
  }
}
