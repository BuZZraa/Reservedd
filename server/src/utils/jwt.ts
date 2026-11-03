import jwt from "jsonwebtoken";
import crypto from "node:crypto";
import { ACCESS_TOKEN_NAME, REFRESH_TOKEN_NAME } from "../data/constants.js";

export function createAccessToken(tokenDetails: { id: string; role: string }) {
  return jwt.sign(
    { ...tokenDetails, type: ACCESS_TOKEN_NAME},
    process.env.ACCESS_TOKEN_SECRET || "access_token_secret",
    { expiresIn: "15m" },
  );
}

export function createRefreshToken(tokenDetails: { id: string; role: string }) {
  return jwt.sign(
    { ...tokenDetails, type: REFRESH_TOKEN_NAME },
    process.env.REFRESH_TOKEN_SECRET || "refresh_token_secret",
    {
      expiresIn: "7d",
    },
  );
}

export function createCsrfToken() {
  return crypto.randomBytes(32).toString("hex");
}
