import { logger } from "../utils/logger.js";

export const notFound = (req, res, _next) => {
  res.status(404).json({ success: false, message: "Route not found" });
};

export const errorHandler = (err, _req, res, _next) => {
  // Log full error server-side for diagnostics.
  logger.error("API error:", err);

  const status = err.status || err.statusCode || 500;

  // Never leak stack traces or internal error messages to the client in
  // production. The generic message prevents enumeration / fingerprinting.
  const isProd = process.env.NODE_ENV === "production";
  const safeMessage =
    isProd && status >= 500 ? "Internal server error" : err.message || "Internal server error";

  res.status(status).json({
    success: false,
    message: safeMessage,
  });
};
