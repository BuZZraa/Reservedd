import pino from "pino";

export const logger = pino({
  level: process.env.LOG_LEVEL,
  transport:
    process.env.NODE_ENV === "production"
      ? undefined
      : {
          target: "pino-pretty",
          options: {
            colorize: true,
            translateTIme: "SYS:standard",
          },
        },
});