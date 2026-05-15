// Tiny logger that suppresses verbose output in production and never logs
// request bodies (which could contain PII / secrets).
const isProd = process.env.NODE_ENV === "production";

export const logger = {
  info: (...args) => console.log(...args),
  warn: (...args) => console.warn(...args),
  // In production, redact stack traces to avoid leaking server internals via
  // logs that may be aggregated to third-party services.
  error: (msg, err) => {
    if (!err) return console.error(msg);
    if (isProd) {
      console.error(msg, err.message || err);
    } else {
      console.error(msg, err);
    }
  },
  debug: (...args) => {
    if (!isProd) console.log("[debug]", ...args);
  },
};
