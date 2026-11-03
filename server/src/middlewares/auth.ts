import { NextFunction, Request, Response } from "express";
import { ACCESS_TOKEN_NAME, CSRF_TOKEN_NAME } from "../data/constants.js";
import jwt from "jsonwebtoken";
import { AuthenticatedRequest } from "../types/authtypes.js";

export function requireCsrf(req: Request, res: Response, next: NextFunction) {
  const csrfCookie = req.cookies?.[CSRF_TOKEN_NAME];
  const csrfHeader = req.header("x-csrf-token");

  if (!csrfCookie || !csrfHeader || csrfCookie !== csrfHeader) {
    return res.status(403).json({
      message: "Invalid or missing CSRF token.",
    });
  }
  next();
}

export function requireAccessAuth(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction,
) {
  try {
    const accessToken = req.cookies?.[ACCESS_TOKEN_NAME];

    if (!accessToken) {
      return res.status(401).json({
        success: false,
        message: "Access token is missing.",
      });
    }

    const decodedAccessToken = jwt.verify(
      accessToken,
      process.env.ACCESS_TOKEN_SECRET!,
    );

    if (
      typeof decodedAccessToken === "string" ||
      decodedAccessToken?.type !== ACCESS_TOKEN_NAME
    ) {
      return res
        .status(401)
        .json({ success: false, message: "Invalid access token." });
    }

    //Provided decoded user data to the next middleware.
    req.authUser = {
      userId: decodedAccessToken.id,
      role: decodedAccessToken.role,
    };
    next();
  } catch (error) {
    if (
      error instanceof jwt.TokenExpiredError ||
      error instanceof jwt.JsonWebTokenError
    ) {
      return res
        .status(401)
        .json({ success: false, message: "Invalid or expired access token." });
    }
    next(error);
  }
}
