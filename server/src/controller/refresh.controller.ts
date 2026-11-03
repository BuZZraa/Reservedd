import type { Request, Response } from "express";
import { logger } from "../lib/logger.js";
import { setAuthCookies } from "../utils/cookie.js";
import { REFRESH_TOKEN_NAME } from "../data/constants.js";
import jwt from "jsonwebtoken";

export async function refresh(req: Request, res: Response) {
  try {
    const refreshToken = req.cookies?.[REFRESH_TOKEN_NAME];
    if (!refreshToken) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized. Refresh Token is missing.",
      });
    }

    const decodedRefreshToken = jwt.verify(
      refreshToken,
      process.env.REFRESH_TOKEN_SECRET!,
    );
    if (
      typeof decodedRefreshToken === "string" ||
      decodedRefreshToken?.type !== REFRESH_TOKEN_NAME
    ) {
      return res.status(403).json({
        success: false,
        message: "Unauthorized. Invalid refresh token.",
      });
    }

    setAuthCookies(res, {
      id: decodedRefreshToken?.id,
      role: decodedRefreshToken?.role,
    });
    return res
      .status(200)
      .json({ success: true, message: "Tokens refreshed successfully." });
  } catch (error) {
    logger.error(error, "Couldn't refresh tokens. Please try again later.");
    if (
      error instanceof jwt.TokenExpiredError ||
      error instanceof jwt.JsonWebTokenError
    ) {
      return res
        .status(401)
        .json({ success: false, message: "Invalid or expired refresh token." });
    }
    return res.status(500).json({
      success: false,
      message: "Couldn't refresh tokens. Please try again later.",
    });
  }
}
