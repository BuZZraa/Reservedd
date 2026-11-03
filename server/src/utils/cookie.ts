import {  ACCESS_MAX_AGE,
  ACCESS_TOKEN_NAME,
  CSRF_TOKEN_NAME,
  REFRESH_MAX_AGE,
  REFRESH_TOKEN_NAME,
} from "../data/constants.js";
import {
  createAccessToken,
  createCsrfToken,
  createRefreshToken,
} from "./jwt.js";
import type { CookieOptions, Response } from "express";

const COOKIE_SECURE = process.env.COOKIE_SECURE === "true";
const COOKIE_SAME_SITE: CookieOptions["sameSite"] =
  process.env.COOKIE_SAME_SITE === "strict" ||
  process.env.COOKIE_SAME_SITE === "none" ||
  process.env.COOKIE_SAME_SITE === "lax"
    ? process.env.COOKIE_SAME_SITE
    : "lax";

export function setAuthCookies(
  res: Response,
  tokenDetails: {
    id: string;
    role: string;
  },
) {
  const accessToken = createAccessToken(tokenDetails);
  const refreshToken = createRefreshToken(tokenDetails);
  const csrfToken = createCsrfToken();

  res.cookie(ACCESS_TOKEN_NAME, accessToken, {
    httpOnly: true,
    secure: COOKIE_SECURE,
    sameSite: COOKIE_SAME_SITE,
    maxAge: ACCESS_MAX_AGE,
  });
  res.cookie(REFRESH_TOKEN_NAME, refreshToken, {
    httpOnly: true,
    secure: COOKIE_SECURE,
    sameSite: COOKIE_SAME_SITE,
    maxAge: REFRESH_MAX_AGE,
  });
  res.cookie(CSRF_TOKEN_NAME, csrfToken, {
    httpOnly: false,
    secure: COOKIE_SECURE,
    sameSite: COOKIE_SAME_SITE,
    maxAge: REFRESH_MAX_AGE,
  });
}

export function clearCookies(res: Response) {
  const clearOptions: CookieOptions = {
    secure: COOKIE_SECURE,
    sameSite: COOKIE_SAME_SITE,
    path: "/",
  };

  res.clearCookie(ACCESS_TOKEN_NAME, clearOptions);
  res.clearCookie(REFRESH_TOKEN_NAME, clearOptions);
  res.clearCookie(CSRF_TOKEN_NAME, clearOptions);
}
