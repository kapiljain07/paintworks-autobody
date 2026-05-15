import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import { FiCheckCircle, FiLoader } from "react-icons/fi";
import { createAppointment } from "../utils/api";
import { sanitizeText, sanitizeMultiline } from "../utils/sanitize";

const SERVICE_OPTIONS = [
  "Express Repair",
  "Panel Beating",
  "Spray Painting",
  "Insurance Claim",
  "Towing",
  "Genuine Parts",
  "Other",
];

const FIELD_LIMITS = {
  name: 80,
  email: 254,
  phone: 30,
  vehicle: 120,
  message: 1000,
};

// Mirror of server-side rules. Defence-in-depth — never trust the frontend
// alone, but reject obviously-bad input early for UX.
const NAME_RE = /^[\p{L}\p{M}\s'.\-]+$/u;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^[+\d\s().-]+$/;

const initialState = {
  name: "",
  email: "",
  phone: "",
  service: "",
  location: "Moorabbin",
  vehicle: "",
  preferredDate: "",
  message: "",
  // Honeypot field — hidden from real users; bots fill it.
  website: "",
};

const validate = (form) => {
  const errors = {};
  if (!form.name || form.name.length < 2) errors.name = "Please enter your name";
  else if (!NAME_RE.test(form.name)) errors.name = "Name contains invalid characters";

  if (!EMAIL_RE.test(form.email)) errors.email = "Valid email required";
  else if (form.email.length > FIELD_LIMITS.email) errors.email = "Email is too long";

  const digits = form.phone.replace(/\D/g, "");
  if (!form.phone || digits.length < 6) errors.phone = "Valid phone number required";
  else if (!PHONE_RE.test(form.phone)) errors.phone = "Phone contains invalid characters";

  if (!form.service) errors.service = "Please choose a service";
  if (!form.location) errors.location = "Please choose a location";
  if (!form.preferredDate) errors.preferredDate = "Please choose a date";
  else {
    const d = new Date(form.preferredDate);
    if (Number.isNaN(d.getTime())) errors.preferredDate = "Invalid date";
    else if (d.getTime() < Date.now() - 60 * 60 * 1000)
      errors.preferredDate = "Date must be in the future";
  }
  return errors;
};

const BookingForm = () => {
  const [form, setForm] = useState(initialState);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(null);

  // Capture when the form rendered. Used as a passive bot signal — submissions
  // faster than ~1.5s are almost certainly automated.
  const renderedAtRef = useRef(0);
  useEffect(() => {
    renderedAtRef.current = Date.now();
  }, []);

  const onChange = (e) => {
    const { name, value } = e.target;
    const limit = FIELD_LIMITS[name];
    const cleaned =
      name === "message"
        ? sanitizeMultiline(value, limit)
        : limit
        ? sanitizeText(value, limit)
        : value;
    setForm((f) => ({ ...f, [name]: cleaned }));
    if (errors[name]) setErrors((p) => ({ ...p, [name]: undefined }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();

    // Reject if the honeypot is filled — silently succeed so bots don't learn.
    if (form.website) {
      setSuccess({ name: form.name || "there", email: form.email, service: form.service, location: form.location });
      return;
    }

    const v = validate(form);
    if (Object.keys(v).length) {
      setErrors(v);
      toast.error("Please correct the highlighted fields.");
      return;
    }
    setLoading(true);
    try {
      const payload = {
        name: form.name,
        email: form.email,
        phone: form.phone,
        service: form.service,
        location: form.location,
        vehicle: form.vehicle,
        preferredDate: new Date(form.preferredDate).toISOString(),
        message: form.message,
        website: form.website, // honeypot (server validates)
        renderedAt: renderedAtRef.current,
      };
      const res = await createAppointment(payload);
      setSuccess(res.data);
      setForm({ ...initialState });
      toast.success("Booking received! Check your email for confirmation.");
    } catch (err) {
      if (err.fields) setErrors(err.fields);
      toast.error(err.message || "Could not submit booking. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="card text-center"
      >
        <FiCheckCircle className="text-brand-red text-5xl mx-auto mb-4" />
        <h3 className="text-2xl font-bold uppercase tracking-wide">Booking Received!</h3>
        <p className="text-white/70 mt-3">
          Thanks {success.name}. We've sent a confirmation to{" "}
          <span className="text-white">{success.email}</span>. Our team will be in touch
          shortly to confirm your <span className="text-white">{success.service}</span> at
          our <span className="text-white">{success.location}</span> location.
        </p>
        <button
          onClick={() => setSuccess(null)}
          className="btn-outline mt-6"
        >
          Submit another booking
        </button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="card grid gap-4 md:grid-cols-2" noValidate>
      {/* Honeypot — visually hidden from real users, accessible to bots only. */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          left: "-10000px",
          top: "auto",
          width: "1px",
          height: "1px",
          overflow: "hidden",
        }}
      >
        <label htmlFor="website">Leave this field empty</label>
        <input
          type="text"
          id="website"
          name="website"
          tabIndex="-1"
          autoComplete="off"
          value={form.website}
          onChange={onChange}
        />
      </div>

      <div className="md:col-span-1">
        <label className="label" htmlFor="name">Full Name *</label>
        <input
          id="name" name="name" type="text" value={form.name} onChange={onChange}
          maxLength={FIELD_LIMITS.name}
          className={`input ${errors.name ? "border-brand-red" : ""}`}
          placeholder="Jane Smith" autoComplete="name"
        />
        {errors.name && <p className="text-brand-red text-xs mt-1">{errors.name}</p>}
      </div>

      <div className="md:col-span-1">
        <label className="label" htmlFor="email">Email *</label>
        <input
          id="email" name="email" type="email" value={form.email} onChange={onChange}
          maxLength={FIELD_LIMITS.email}
          className={`input ${errors.email ? "border-brand-red" : ""}`}
          placeholder="you@example.com" autoComplete="email"
        />
        {errors.email && <p className="text-brand-red text-xs mt-1">{errors.email}</p>}
      </div>

      <div>
        <label className="label" htmlFor="phone">Phone *</label>
        <input
          id="phone" name="phone" type="tel" value={form.phone} onChange={onChange}
          maxLength={FIELD_LIMITS.phone} inputMode="tel"
          className={`input ${errors.phone ? "border-brand-red" : ""}`}
          placeholder="04xx xxx xxx" autoComplete="tel"
        />
        {errors.phone && <p className="text-brand-red text-xs mt-1">{errors.phone}</p>}
      </div>

      <div>
        <label className="label" htmlFor="vehicle">Vehicle (Make/Model/Year)</label>
        <input
          id="vehicle" name="vehicle" type="text" value={form.vehicle} onChange={onChange}
          maxLength={FIELD_LIMITS.vehicle}
          className="input" placeholder="e.g. 2022 Toyota Hilux"
        />
      </div>

      <div>
        <label className="label" htmlFor="service">Service *</label>
        <select
          id="service" name="service" value={form.service} onChange={onChange}
          className={`input ${errors.service ? "border-brand-red" : ""}`}
        >
          <option value="">Choose a service…</option>
          {SERVICE_OPTIONS.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
        {errors.service && <p className="text-brand-red text-xs mt-1">{errors.service}</p>}
      </div>

      <div>
        <label className="label" htmlFor="location">Location *</label>
        <select
          id="location" name="location" value={form.location} onChange={onChange}
          className={`input ${errors.location ? "border-brand-red" : ""}`}
        >
          <option value="Moorabbin">Moorabbin</option>
          <option value="Truganina">Truganina</option>
        </select>
        {errors.location && <p className="text-brand-red text-xs mt-1">{errors.location}</p>}
      </div>

      <div className="md:col-span-2">
        <label className="label" htmlFor="preferredDate">Preferred Date & Time *</label>
        <input
          id="preferredDate" name="preferredDate" type="datetime-local"
          value={form.preferredDate} onChange={onChange}
          min={new Date().toISOString().slice(0, 16)}
          className={`input ${errors.preferredDate ? "border-brand-red" : ""}`}
        />
        {errors.preferredDate && (
          <p className="text-brand-red text-xs mt-1">{errors.preferredDate}</p>
        )}
      </div>

      <div className="md:col-span-2">
        <label className="label" htmlFor="message">Tell us about the damage (optional)</label>
        <textarea
          id="message" name="message" rows={4} value={form.message} onChange={onChange}
          maxLength={FIELD_LIMITS.message}
          className="input resize-none"
          placeholder="Describe what happened, where it was hit, etc."
        />
        <p className="text-[11px] text-white/40 mt-1">
          {form.message.length}/{FIELD_LIMITS.message}
        </p>
      </div>

      <div className="md:col-span-2 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pt-2">
        <p className="text-xs text-white/50">
          By submitting, you agree to be contacted about your booking. We never share your details.
        </p>
        <button type="submit" className="btn-primary min-w-[180px]" disabled={loading}>
          {loading ? (
            <>
              <FiLoader className="animate-spin" /> Submitting…
            </>
          ) : (
            <>Request Booking</>
          )}
        </button>
      </div>
    </form>
  );
};

export default BookingForm;
