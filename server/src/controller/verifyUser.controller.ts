import type { Response } from "express";
import { logger } from "../lib/logger.js";
import { checkUserExistsById } from "../repository/user.repository.js";
import { AuthenticatedRequest } from "../types/authtypes.js";

export async function verifyUser(req: AuthenticatedRequest, res: Response) {
  try {
    const user = await checkUserExistsById(req?.authUser?.userId ?? "");

    if (!user) {
      return res
        .status(404)
        .json({ success: false, message: "User not found." });
    }

    return res.status(200).json({ success: true, user });
  } catch (error) {
    logger.error(error, "Verify user error.");
    return res.status(401).json({
      success: false,
      message: "Unauthorized",
    });
  }
}
