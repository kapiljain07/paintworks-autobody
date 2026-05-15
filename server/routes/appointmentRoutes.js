import { Router } from "express";
import { body, validationResult } from "express-validator";
import {
  createAppointment,
  listAppointments,
} from "../controllers/appointmentController.js";

const validateAppointment = [
  // Honeypot: bots typically autofill all fields. Reject if non-empty.
  body("website").custom((v) => {
    if (v) throw new Error("Spam detected");
    return true;
  }),
  // Render timestamp from the form. If submitted in <1500ms, treat as bot.
  body("renderedAt")
    .optional({ nullable: true })
    .isInt({ min: 0 })
    .withMessage("Invalid form timing"),

  body("name")
    .trim()
    .isLength({ min: 2, max: 80 })
    .withMessage("Name is required")
    // Letters, spaces, hyphens, apostrophes, dots only — block script-like input.
    .matches(/^[\p{L}\p{M}\s'.\-]+$/u)
    .withMessage("Name contains invalid characters"),
  body("email")
    .trim()
    .isEmail()
    .withMessage("Valid email required")
    .isLength({ max: 254 })
    .normalizeEmail(),
  body("phone")
    .trim()
    .isLength({ min: 6, max: 30 })
    .withMessage("Valid phone number required")
    .matches(/^[+\d\s().-]+$/)
    .withMessage("Phone contains invalid characters"),
  body("service")
    .trim()
    .isIn([
      "Express Repair",
      "Panel Beating",
      "Spray Painting",
      "Insurance Claim",
      "Towing",
      "Genuine Parts",
      "Other",
    ])
    .withMessage("Invalid service selection"),
  body("location")
    .isIn(["Moorabbin", "Truganina"])
    .withMessage("Choose a valid location"),
  body("preferredDate")
    .isISO8601()
    .withMessage("Preferred date is required")
    .custom((v) => {
      const d = new Date(v);
      const now = Date.now();
      const max = now + 365 * 24 * 60 * 60 * 1000;
      if (d.getTime() < now - 60 * 60 * 1000) throw new Error("Date is in the past");
      if (d.getTime() > max) throw new Error("Date is too far in the future");
      return true;
    }),
  body("vehicle").optional().trim().isLength({ max: 120 }),
  body("message").optional().trim().isLength({ max: 1000 }),
];

const handleValidation = (req, res, next) => {
  const errors = validationResult(req);
  if (errors.isEmpty()) return next();
  const fields = {};
  errors.array().forEach((e) => {
    fields[e.path] = e.msg;
  });
  return res
    .status(400)
    .json({ success: false, message: "Please correct the form.", fields });
};

// Factory so the write rate limiter is wired in at app startup.
export default (writeLimiter) => {
  const router = Router();
  router.post(
    "/",
    writeLimiter,
    validateAppointment,
    handleValidation,
    createAppointment
  );
  router.get("/", listAppointments);
  return router;
};
