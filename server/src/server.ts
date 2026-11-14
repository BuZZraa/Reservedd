import express from "express";
import "dotenv/config";
import { apiRouter } from "./routes/index.js";
import cors from "cors";
import cookieParser from "cookie-parser";
import { logger } from "./lib/logger.js";
import rateLimit from "express-rate-limit";

const app = express();

// General API rate limiter
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // Time window: 15 minutes
  max: 200, // Maximum 200 requests per IP within the time window
  standardHeaders: true, // Include rate-limit information in standard response headers
  legacyHeaders: false, // Disable older X-RateLimit-* headers
  message: {
    message: "Too many requests, please try again later",
  }, // Response sent when the limit is exceeded
});

// Authentication rate limiter
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // Time window: 15 minutes
  max: 10, // Maximum 10 requests per IP within the time window
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    message: "Too many requests, please try again later",
  },
});

// Disable the X-Powered-By response header to avoid exposing that the backend uses Express.
app.disable("x-powered-by");

const port = process.env.PORT || 5000;
const allowedOrigins = process.env.CORS_ALLOWED_ORIGINS?.split(",") || [];

// Configure CORS to allow cross-origin requests with credentials (cookies).
// Requests without an Origin header are allowed.
app.use(
  cors({
    credentials: true,
    origin(requestOrigin, callback) {
      if (!requestOrigin) {
        return callback(null, true);
      }

      if (allowedOrigins.includes(requestOrigin)) {
        return callback(null, true);
      }

      return callback(new Error("Not allowed by CORS"));
    },
  }),
);

app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/api", apiLimiter);
app.use("/api/auth", authLimiter);
app.use("/api", apiRouter);

app.listen(port, () => {
  logger.info(`Server is running on port ${port}.`);
});
