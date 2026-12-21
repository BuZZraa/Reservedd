import { Router } from "express";
import { authRouter } from "./auth.js";
import { eventsRouter } from "./events.js";

export const apiRouter = Router();

apiRouter.use("/events", eventsRouter);
apiRouter.use("/auth", authRouter);
apiRouter.get("/health", (req, res) => {
  res.status(200).json({ message: "Server is running!" });
});
