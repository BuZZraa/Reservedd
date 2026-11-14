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

export const authRouter = Router();

authRouter.post("/register", validateBody(registerUserSchema), register);

authRouter.post("/login", validateBody(loginUserSchema), login);

authRouter.post("/logout", requireCsrf, logout);

authRouter.get("/google", google);

authRouter.get("/google/callback", googleCallback);

authRouter.post("/refresh", requireCsrf, refresh);

authRouter.get("/me", requireAccessAuth, verifyUser);
