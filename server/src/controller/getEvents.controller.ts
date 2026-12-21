import { Request, Response } from "express";
import { logger } from "../lib/logger.js";
import { fetchFirstTenEvents } from "../repository/event.repository.js";

export async function getEvents(req: Request, res: Response) {
  try {
    const events = await fetchFirstTenEvents();
    return res.status(200).json({ success: true, events });
  } catch (error) {
    logger.error(error, "Failed to fetch events.");
    return res.status(500).json({
      success: false,
      message: "Failed to fetch events. Please try again later.",
    });
  }
}
