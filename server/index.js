import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import rateLimit from "express-rate-limit";
import mongoSanitize from "express-mongo-sanitize";
import dotenv from "dotenv";

import { connectDB } from "./config/db.js";
import appointmentRoutes from "./routes/appointmentRoutes.js";
import { errorHandler, notFound } from "./middleware/errorHandler.js";
import { logger } from "./utils/logger.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const isProd = process.env.NODE_ENV === "production";

// Trust the first reverse proxy (Nginx / Render / Railway etc.) so rate-limits
// see the real client IP, not the proxy.
app.set("trust proxy", 1);
// Defence-in-depth: also strip the framework banner.
app.disable("x-powered-by");

// --- Security middleware ---------------------------------------------------

// Helmet sets sensible defaults: HSTS, X-Content-Type-Options, X-DNS-Prefetch,
// X-Download-Options, X-Permitted-Cross-Domain-Policies, Referrer-Policy and
// removes X-Powered-By. We disable contentSecurityPolicy here because the API
// only returns JSON — CSP belongs on the static host serving HTML.
app.use(
  helmet({
    contentSecurityPolicy: false,
    crossOriginResourcePolicy: { policy: "same-site" },
    referrerPolicy: { policy: "strict-origin-when-cross-origin" },
    strictTransportSecurity: isProd
      ? { maxAge: 63072000, includeSubDomains: true, preload: true }
      : false,
  })
);

// Strict CORS: only the configured client origin(s). NEVER fall back to "*"
// in production — that defeats CSRF/origin protections.
const allowedOrigins = (process.env.CLIENT_URL || "")
  .split(",")
  .map((s) => s.trim())
  .filter(Boolean);

app.use(
  cors({
    origin: (origin, cb) => {
      // Same-origin/curl requests have no Origin header.
      if (!origin) return cb(null, true);
      if (allowedOrigins.length === 0) {
        return isProd
          ? cb(new Error("CORS: CLIENT_URL not configured"))
          : cb(null, true); // permissive in dev only
      }
      if (allowedOrigins.includes(origin)) return cb(null, true);
      return cb(new Error("CORS: origin not allowed"));
    },
    credentials: true,
    methods: ["GET", "POST"],
    maxAge: 86400,
  })
);

// Body parsers with hard size caps to prevent payload-flood DoS.
app.use(express.json({ limit: "16kb" }));
app.use(express.urlencoded({ extended: true, limit: "16kb" }));

// Strip $ and . from any key in body/query/params — blocks NoSQL injection
// patterns like { "email": { "$ne": null } }.
app.use(mongoSanitize({ replaceWith: "_" }));

// HTTP request logging — combined format omits request bodies (which could
// contain PII). In production, prefer shipping these to a log aggregator.
app.use(morgan(isProd ? "combined" : "dev", { skip: () => false }));

// --- Rate limiters ---------------------------------------------------------

// Tight limiter for write traffic — abuse vector is the booking POST.
const writeLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 8, // 8 booking attempts per IP / 15min
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many booking attempts. Please try again later or call us.",
  },
});

// Looser limiter for everything else (health, list).
const generalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 200,
  standardHeaders: true,
  legacyHeaders: false,
});

app.use("/api/", generalLimiter);

// --- Routes ----------------------------------------------------------------

app.get("/api/health", (_req, res) => {
  res.json({ success: true, status: "ok", service: "paintworks-api" });
});

app.use("/api/appointments", appointmentRoutes(writeLimiter));

// 404 + error handlers
app.use(notFound);
app.use(errorHandler);

// --- Start -----------------------------------------------------------------

const start = async () => {
  try {
    await connectDB();

    // In email-only mode, SMTP is the only path bookings can take. Warn
    // loudly if it's also missing so bookings don't silently disappear.
    const emailOnly = !process.env.MONGODB_URI?.trim();
    const smtpReady =
      process.env.SMTP_USER &&
      process.env.SMTP_PASS &&
      !process.env.SMTP_PASS.includes("PASTE_YOUR");
    if (emailOnly && !smtpReady) {
      logger.warn(
        "⚠️  SMTP not configured. Bookings will be accepted but no emails will be sent. Add SMTP_USER + SMTP_PASS in server/.env."
      );
    }

    app.listen(PORT, () => {
      logger.info(`✅ Paintworks API running on http://localhost:${PORT}`);
    });
  } catch (err) {
    logger.error("❌ Failed to start server:", err);
    process.exit(1);
  }
};

// Crash early on unhandled rejections — prevents the process running in an
// inconsistent state and exposing partial responses.
process.on("unhandledRejection", (reason) => {
  logger.error("Unhandled rejection:", reason);
  process.exit(1);
});

start();
