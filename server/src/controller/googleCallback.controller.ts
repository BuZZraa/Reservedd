import type { Request, Response } from "express";
import { getGoogleUserDetail } from "../lib/google.js";
import { logger } from "../lib/logger.js";
import {
  checkUserExists,
  createUserFromGoogle,
  linkGoogleToExistingUser,
} from "../repository/user.repository.js";
import { setAuthCookies } from "../utils/cookie.js";
import { GoogleLinkData } from "../types/googleTypes.js";

export async function googleCallback(req: Request, res: Response) {
  try {
    const code = req.query.code as string | undefined;
    if (!code) {
      return res
        .status(400)
        .json({ success: false, message: "Google auth code is required!" });
    }
    const { googleId, email, name } = await getGoogleUserDetail(code);
    if (!googleId || !name || !email) {
      return res.status(401).json({
        success: false,
        message: "Google login failed. Invalid user profile.",
      });
    }

    const userInDb = await checkUserExists(email);
    let userData: GoogleLinkData;

    if (userInDb) {
      if (userInDb?.google_id && userInDb?.google_id !== googleId) {
        return res.status(401).json({
          success: false,
          message: "Google account does not match.",
        });
      }

      userData = {
        id: userInDb.id,
        email: userInDb.email,
        role: userInDb.role,
      };

      if (!userInDb?.google_id)
        userData = await linkGoogleToExistingUser(email, googleId);
    } else {
      userData = await createUserFromGoogle(googleId, name, email);
    }

    setAuthCookies(res, {
      id: userData.id,
      role: userData.role,
    });
    return res
      .redirect(
        `${process.env.CLIENT_URL ?? "http://localhost:5173/"}verifyAuth`,
      );
  } catch (error) {
    logger.error(error, "Google callback error.");
    return res.status(500).json({
      success: false,
      message: "Couldn't validate google request. Please try again later.",
    });
  }
}
