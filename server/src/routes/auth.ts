import { Router } from "express";
import { login } from "../controller/login.controller.js";
import { register } from "../controller/register.controller.js";
import { logout } from "../controller/logout.controller.js";
import { validateBody } from "../middlewares/validateBody.js";
import { loginUserSchema, registerUserSchema } from "../schemas/auth.schema.js";
import { google } from "../controller/google.controller.js";
import { requireAccessAuth, requireCsrf } from "../middlewares/auth.js";
import { googleCallback } from "../controller/googleCallback.controller.js";
import { refresh } from "../controller/refresh.controller.js";
import { verifyUser } from "../controller/verifyUser.controller.js";
import { rateLimit } from "express-rate-limit";

export const authRouter = Router();

// Authentication rate limiter
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // Time window: 15 minutes
  max: 10, // Maximum 10 requests per IP within the time window
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    message: "Too many requests, please try again later",
  },
});

authRouter.post("/register", authLimiter, validateBody(registerUserSchema), register);

authRouter.post("/login", authLimiter, validateBody(loginUserSchema), login);

authRouter.post("/logout", requireCsrf, logout);

authRouter.get("/google", authLimiter, google);

authRouter.get("/google/callback", authLimiter, googleCallback);

authRouter.post("/refresh", requireCsrf, refresh);

authRouter.get("/me", requireAccessAuth, verifyUser);
