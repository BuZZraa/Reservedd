import { Redis } from "ioredis";
import { logger } from "../lib/logger.js";

export const redis = new Redis(
  process.env.REDIS_URL ?? "redis://localhost:6379",
  {
    maxRetriesPerRequest: 3,
    enableReadyCheck: true,
    retryStrategy(times) {
      return Math.min(times * 500, 5000);
    },
  },
);

redis.on("connect", () => {
  logger.info("Redis Connecting...");
});

redis.on("ready", () => {
  logger.info("Redis Ready");
});

redis.on("error", (error: Error) => {
  logger.error({ error }, "Redis error");
});
