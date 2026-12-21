import { pool } from "../lib/db.js";
import { getEventsFromCache, setEventsCache } from "../lib/eventsCache.js";
import { EventType } from "../types/eventTypes.js";

export async function createEventListing(eventDetails: EventType) {
  const result = await pool.query(
    `
        INSERT INTO events (title, description, price, location, images, max_participants, user_id, start_date, end_date)
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
        RETURNING id, title, description, price, location, images, max_participants, user_id, start_date, end_date`,
    [
      eventDetails?.title,
      eventDetails?.description,
      eventDetails?.price,
      eventDetails?.location,
      eventDetails?.images,
      eventDetails?.max_participants,
      eventDetails?.user_id,
      eventDetails?.start_date,
      eventDetails?.end_date,
    ],
  );
  return result.rows[0];
}

export async function deleteEventById(eventId: string, userId: string) {
  const result = await pool.query(
    `
    DELETE FROM events
    WHERE id = $1 AND user_id = $2
    RETURNING id, title, description, price, location, images, max_participants, user_id, start_date, end_date
    `,
    [eventId, userId],
  );
  return result.rows[0];
}

export async function fetchFirstTenEvents() {
  const eventsCacheData = null;
  if (!eventsCacheData) {
    
    const result = await pool.query(`
      SELECT id, title, description, price, location, images,
      max_participants, user_id, start_date, end_date
      FROM events
      WHERE end_date >= NOW()
      ORDER BY start_date ASC, id ASC
      LIMIT 10
      `);
      setEventsCache(result.rows);
      return result.rows;
    }
  return eventsCacheData;
}
