import nodemailer from "nodemailer";
import { escapeHtml, stripCrlf } from "./escape.js";

let transporter = null;

const getTransporter = () => {
  if (transporter) return transporter;
  if (!process.env.SMTP_HOST || !process.env.SMTP_USER) {
    return null;
  }
  transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: process.env.SMTP_SECURE === "true",
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
  return transporter;
};

const baseStyles = `
  font-family: Arial, Helvetica, sans-serif; color:#1f2937; line-height:1.6;
`;

export const sendAppointmentEmails = async (appt) => {
  const t = getTransporter();
  if (!t) {
    console.warn("✉️  SMTP not configured — skipping email notifications.");
    return { skipped: true };
  }

  const from = process.env.MAIL_FROM || process.env.SMTP_USER;
  const adminTo = process.env.MAIL_TO || process.env.SMTP_USER;

  // Escape every user-supplied value before placing it in HTML.
  // Strip CR/LF for anything that could end up in a header (subject, to-address).
  const safe = {
    name: escapeHtml(appt.name),
    email: escapeHtml(appt.email),
    phone: escapeHtml(appt.phone),
    service: escapeHtml(appt.service),
    location: escapeHtml(appt.location),
    vehicle: escapeHtml(appt.vehicle || "—"),
    message: escapeHtml(appt.message || "—"),
  };
  const subjectName = stripCrlf(appt.name).slice(0, 60);
  const subjectService = stripCrlf(appt.service).slice(0, 60);

  const formattedDate = new Date(appt.preferredDate).toLocaleString("en-AU", {
    dateStyle: "full",
    timeStyle: "short",
    timeZone: "Australia/Melbourne",
  });

  const adminHtml = `
    <div style="${baseStyles}">
      <h2 style="color:#dc2626;">🚗 New Booking — Paintworks Autobody</h2>
      <p>A new appointment request has been received from the website.</p>
      <table style="border-collapse:collapse;">
        <tr><td><b>Name:</b></td><td>${safe.name}</td></tr>
        <tr><td><b>Email:</b></td><td>${safe.email}</td></tr>
        <tr><td><b>Phone:</b></td><td>${safe.phone}</td></tr>
        <tr><td><b>Service:</b></td><td>${safe.service}</td></tr>
        <tr><td><b>Location:</b></td><td>${safe.location}</td></tr>
        <tr><td><b>Vehicle:</b></td><td>${safe.vehicle}</td></tr>
        <tr><td><b>Preferred:</b></td><td>${escapeHtml(formattedDate)}</td></tr>
        <tr><td valign="top"><b>Message:</b></td><td>${safe.message}</td></tr>
      </table>
    </div>
  `;

  const userHtml = `
    <div style="${baseStyles}">
      <h2 style="color:#dc2626;">Thank you, ${safe.name}!</h2>
      <p>We've received your booking request at <b>Paintworks Autobody Shop</b>. Our team will confirm your appointment within business hours.</p>
      <p><b>Booking summary</b></p>
      <ul>
        <li>Service: ${safe.service}</li>
        <li>Location: ${safe.location}</li>
        <li>Preferred date/time: ${escapeHtml(formattedDate)}</li>
      </ul>
      <p>If urgent, call us on <a href="tel:+61395545555">(03) 9554 5555</a> or message on
      <a href="https://wa.me/6139554555">WhatsApp</a>.</p>
      <hr/>
      <p style="font-size:12px;color:#6b7280;">Paintworks Autobody Shop — Moorabbin & Truganina, Melbourne</p>
    </div>
  `;

  await Promise.all([
    t.sendMail({
      from,
      to: adminTo,
      subject: `🚗 New Booking — ${subjectName} (${subjectService})`,
      html: adminHtml,
      // Plain-text fallback prevents HTML-only readers from rendering empty.
      text: `New booking from ${stripCrlf(appt.name)} for ${stripCrlf(
        appt.service
      )} at ${stripCrlf(appt.location)} (${formattedDate}).`,
    }),
    t.sendMail({
      from,
      to: appt.email,
      subject: "We received your Paintworks booking request",
      html: userHtml,
      text: `Hi ${stripCrlf(appt.name)},\n\nWe received your booking for ${stripCrlf(
        appt.service
      )} at our ${stripCrlf(
        appt.location
      )} workshop on ${formattedDate}. Our team will be in touch shortly.\n\nPaintworks Autobody Shop`,
    }),
  ]);

  return { sent: true };
};
