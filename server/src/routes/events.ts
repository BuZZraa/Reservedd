import { Router } from "express";
import { requireAccessAuth } from "../middlewares/auth.js";
import { createEvent } from "../controller/createEvent.controller.js";
import { validateBody } from "../middlewares/validateBody.js";
import { createEventSchema } from "../schemas/events.schema.js";
import { deleteEvent } from "../controller/deleteEvent.controller.js";
import { getEvents } from "../controller/getEvents.controller.js";

export const eventsRouter = Router();

eventsRouter.get("/", getEvents);

eventsRouter.post(
  "/createEvent",
  requireAccessAuth,
  validateBody(createEventSchema),
  createEvent,
);

eventsRouter.delete("/:eventId", requireAccessAuth, deleteEvent);
