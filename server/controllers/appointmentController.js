import mongoose from "mongoose";
import Appointment from "../models/Appointment.js";
import { sendAppointmentEmails } from "../utils/mailer.js";
import { logger } from "../utils/logger.js";

// "Email-only mode" is on when MONGODB_URI is unset/blank. In that mode the
// backend skips the database write entirely and only sends booking emails.
// Perfect for small businesses that prefer Gmail as their booking inbox.
const isEmailOnlyMode = () => !process.env.MONGODB_URI?.trim();
const isDbReady = () => mongoose.connection.readyState === 1;

// Forms submitted faster than this are almost certainly bots.
const MIN_FILL_MS = 1500;
// Cap how far in the past renderedAt can be (10 minutes) — defends against
// replayed/stale tokens.
const MAX_FILL_MS = 10 * 60 * 1000;

const generatePublicId = () =>
  `BK-${Date.now().toString(36).toUpperCase()}-${Math.random()
    .toString(36)
    .slice(2, 6)
    .toUpperCase()}`;

export const createAppointment = async (req, res, next) => {
  try {
    // Time-based bot check (defense layered with the honeypot).
    const renderedAt = Number(req.body.renderedAt);
    if (Number.isFinite(renderedAt)) {
      const elapsed = Date.now() - renderedAt;
      if (elapsed < MIN_FILL_MS || elapsed > MAX_FILL_MS) {
        // Don't reveal which check tripped — return a generic message.
        return res.status(400).json({
          success: false,
          message: "Form session expired. Please reload and try again.",
        });
      }
    }

    // Whitelist fields. Never spread the entire request body — prevents
    // mass-assignment of fields like `status` or `source`.
    const payload = {
      name: req.body.name,
      email: req.body.email,
      phone: req.body.phone,
      service: req.body.service,
      location: req.body.location,
      vehicle: req.body.vehicle,
      preferredDate: req.body.preferredDate,
      message: req.body.message,
      source: "website",
    };

    let appt;

    if (isEmailOnlyMode()) {
      // Email-only mode: don't touch Mongo. Build a lightweight in-memory
      // record so the mailer + response shape stays identical.
      appt = {
        ...payload,
        _id: generatePublicId(),
        createdAt: new Date(),
      };
      logger.info(`📧 Booking received (email-only mode): ${appt._id}`);
    } else {
      // DB-backed mode (when MongoDB Atlas / local Mongo is configured).
      if (!isDbReady()) {
        return res.status(503).json({
          success: false,
          message:
            "Booking service is temporarily unavailable. Please try again or call us.",
        });
      }
      appt = await Appointment.create(payload);
    }

    // Fire-and-forget email; never fail the booking if email is down.
    sendAppointmentEmails(appt).catch((e) =>
      logger.error("Email send failed:", e)
    );

    // Echo back only safe public fields.
    return res.status(201).json({
      success: true,
      message:
        "Booking received! We've emailed you a confirmation and will be in touch shortly.",
      data: {
        id: appt._id,
        name: appt.name,
        email: appt.email,
        service: appt.service,
        location: appt.location,
        preferredDate: appt.preferredDate,
      },
    });
  } catch (err) {
    if (err.name === "ValidationError") {
      const fields = Object.fromEntries(
        Object.entries(err.errors).map(([k, v]) => [k, v.message])
      );
      return res.status(400).json({
        success: false,
        message: "Please correct the highlighted fields.",
        fields,
      });
    }
    next(err);
  }
};

export const listAppointments = async (_req, res, next) => {
  // Admin endpoint — locked off in production until real auth is wired up.
  if (process.env.NODE_ENV === "production" && process.env.ENABLE_ADMIN !== "true") {
    return res.status(403).json({
      success: false,
      message: "Admin endpoints disabled. Configure auth before enabling.",
    });
  }
  // Not available in email-only mode (no records to list).
  if (isEmailOnlyMode()) {
    return res.status(404).json({
      success: false,
      message:
        "Appointment history is not available — site runs in email-only mode. Check your bookings inbox.",
    });
  }
  try {
    if (!isDbReady()) {
      return res.status(503).json({
        success: false,
        message: "Database not connected.",
      });
    }
    const items = await Appointment.find()
      .sort({ createdAt: -1 })
      .limit(200)
      .lean();
    return res.json({ success: true, count: items.length, data: items });
  } catch (err) {
    next(err);
  }
};
