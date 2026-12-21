import type { EventType } from "../types/eventTypes.js";
import { redis } from "./redis.js";

const EVENT_CACHE_KEY = "user:events";
const EVENT_CACHE_CACHE_TTL_SECONDS = 300;

export async function getEventsFromCache(): Promise<EventType[] | null> {
  const events = await redis.get(EVENT_CACHE_KEY);
  if (!events) return null;
  return JSON.parse(events) as EventType[];
}

export async function setEventsCache(events: EventType[]): Promise<void> {
  await redis.set(
    EVENT_CACHE_KEY,
    JSON.stringify(events),
    "EX",
    EVENT_CACHE_CACHE_TTL_SECONDS,
  );
}

export async function clearEventsCache(): Promise<void> {
  await redis.del(EVENT_CACHE_KEY);
}
