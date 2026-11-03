import { OAuth2Client } from "google-auth-library";
import { GoogleUserProfile } from "../types/googleTypes.js";

const googleClient = new OAuth2Client({
  clientId: process.env.GOOGLE_CLIENT_ID,
  clientSecret: process.env.GOOGLE_CLIENT_SECRET,
  redirectUri: process.env.GOOGLE_CALLBACK_URL,
});

export function getGoogleAuthUrl() {
  return googleClient.generateAuthUrl({
    access_type: "online",
    scope: ["profile", "openid", "email"],
    prompt: "select_account",
  });
}

export async function getGoogleUserDetail(
  code: string,
): Promise<GoogleUserProfile> {
  const { tokens } = await googleClient.getToken(code);

  //User info received from google
  const googleInfo = await googleClient.verifyIdToken({
    audience: process.env.GOOGLE_CLIENT_ID,
    idToken: tokens.id_token ?? "",
  });

  const payload = googleInfo.getPayload();
  return {
    googleId: payload?.sub ?? "",
    name: payload?.name ?? "",
    email: payload?.email ?? "",
  };
}
