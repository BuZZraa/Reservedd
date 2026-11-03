import { Router } from "express";
import { authRouter } from "./auth.js";

export const apiRouter = Router();

apiRouter.use("/auth", authRouter);
apiRouter.get("/health", (req, res) => {
  res.status(200).json({ message: "Server is running!" });
});
