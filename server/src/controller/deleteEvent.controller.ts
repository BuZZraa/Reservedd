import type { Response } from "express";
import { logger } from "../lib/logger.js";
import { deleteEventById } from "../repository/event.repository.js";
import { AuthenticatedRequest } from "../types/authtypes.js";

export async function deleteEvent(req: AuthenticatedRequest, res: Response) {
  try {
    const userId = req.authUser?.userId;
    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Authenticated user is required to delete event.",
      });
    }

    const eventId = req.params.eventId;
    if (typeof eventId !== "string") {
      return res.status(400).json({
        success: false,
        message: "A valid event id is required.",
      });
    }

    const deleted = await deleteEventById(eventId, userId);
    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: "Event not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Successfully deleted event.",
    });
  } catch (error) {
    logger.error(error, "Failed to delete event.");
    return res.status(500).json({
      success: false,
      message: "Failed to delete event. Please try again later.",
    });
  }
}
