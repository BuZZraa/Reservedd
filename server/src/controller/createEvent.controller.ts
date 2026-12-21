import type { Request, Response } from "express";
import { logger } from "../lib/logger.js";
import { createEventListing } from "../repository/event.repository.js";

export async function createEvent(req: Request, res: Response) {
  try {
    const {
      title,
      description,
      price,
      location,
      images,
      max_participants,
      user_id,
      start_date,
      end_date,
    } = req.body;

    await createEventListing({
      title,
      description,
      price,
      location,
      images,
      max_participants,
      user_id,
      start_date,
      end_date,
    });
    return res
      .status(201)
      .json({ success: true, message: "Successfully created event." });
  } catch (error) {
    logger.error(error, "Failed to create event.");
    return res.status(500).json({
      success: false,
      message: "Failed to create event. Please try again later.",
    });
  }
}
