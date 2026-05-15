import { Seo } from "../utils/seo.jsx";
import { motion } from "framer-motion";
import BookingForm from "../components/BookingForm";
import { BUSINESS, IMAGES } from "../utils/constants";
import { FaPhoneAlt, FaWhatsapp } from "react-icons/fa";
import { FiClock, FiMapPin, FiShield } from "react-icons/fi";

const BookAppointment = () => {
  return (
    <>
      <Seo
        title="Book a Repair Appointment | Paintworks Autobody Melbourne"
        description="Book your auto body repair online with Paintworks Autobody Shop in Moorabbin or Truganina. Free quote, insurance approved, free towing across Melbourne."
        path="/book"
      />

      <section className="relative py-16 md:py-24 overflow-hidden">
        <img
          src={IMAGES.garage}
          alt="Booking a car repair at a professional Melbourne workshop"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-black/95 via-black/85 to-brand-red/30" />
        <div className="relative container-px grid lg:grid-cols-12 gap-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:col-span-5"
          >
            <span className="eyebrow">Book Online</span>
            <h1 className="heading">Get Your Free Quote</h1>
            <p className="text-white/70 mt-4 leading-relaxed">
              Tell us about your vehicle and we'll get back to you within business hours.
              For urgent jobs, call or WhatsApp directly.
            </p>

            <ul className="mt-8 space-y-4">
              {[
                { icon: <FiShield />, t: "Insurance Approved", d: "We deal with all major insurers" },
                { icon: <FiClock />, t: "Express Service", d: "Most repairs back within 48 hours" },
                { icon: <FiMapPin />, t: "Two Locations", d: "Moorabbin · Truganina" },
              ].map((b) => (
                <li key={b.t} className="flex gap-4">
                  <div className="w-12 h-12 rounded-md bg-brand-red/15 border border-brand-red/30 grid place-items-center text-brand-red text-xl shrink-0">
                    {b.icon}
                  </div>
                  <div>
                    <div className="font-semibold uppercase tracking-wide">{b.t}</div>
                    <div className="text-white/60 text-sm">{b.d}</div>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-2">
              <a href={`tel:${BUSINESS.phoneTel}`} className="btn-outline text-sm">
                <FaPhoneAlt /> {BUSINESS.phone}
              </a>
              <a
                href={BUSINESS.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="btn bg-[#25D366] hover:bg-[#1ebe5c] text-white text-sm"
              >
                <FaWhatsapp /> WhatsApp
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-7"
          >
            <BookingForm />
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default BookAppointment;
