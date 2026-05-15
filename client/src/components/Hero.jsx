import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FaWhatsapp, FaPhoneAlt } from "react-icons/fa";
import { FiCalendar, FiStar, FiShield, FiZap } from "react-icons/fi";
import { BUSINESS, IMAGES } from "../utils/constants";

const Hero = () => {
  return (
    <section className="relative min-h-[92vh] flex items-center overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={IMAGES.hero}
          alt="Professional auto body repair workshop in Melbourne with technician working on a vehicle"
          className="w-full h-full object-cover"
          loading="eager"
          fetchpriority="high"
          width="1920"
          height="1080"
        />
        <div className="absolute inset-0 bg-hero-gradient" />
        <div className="absolute inset-0 grid-bg opacity-30" />
      </div>

      <div className="relative container-px py-32 grid lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-8">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 bg-brand-red/15 border border-brand-red/40 text-brand-red px-3 py-1 rounded-full text-xs uppercase tracking-[0.2em] font-semibold"
          >
            <FiStar /> Rated 4.9/5 · 187+ Reviews
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mt-5 font-display uppercase text-4xl sm:text-5xl lg:text-7xl font-bold leading-[1.05] tracking-tight"
          >
            Melbourne's <span className="text-brand-red">Trusted</span>
            <br />
            Auto Body Repair Experts
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="mt-5 text-lg md:text-xl text-white/80 max-w-2xl"
          >
            Fast Repairs · Insurance Approved · Genuine Parts. Two convenient locations in
            <span className="text-white font-semibold"> Moorabbin</span> &
            <span className="text-white font-semibold"> Truganina</span>.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <Link to="/book" className="btn-primary">
              <FiCalendar /> Book Appointment
            </Link>
            <a href={`tel:${BUSINESS.phoneTel}`} className="btn-outline">
              <FaPhoneAlt /> Call Now
            </a>
            <a
              href={BUSINESS.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="btn bg-[#25D366] hover:bg-[#1ebe5c] text-white"
            >
              <FaWhatsapp /> WhatsApp
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-2xl"
          >
            {[
              { icon: <FiZap />, label: "Express Repair" },
              { icon: <FiShield />, label: "Insurance Approved" },
              { icon: <FiStar />, label: "Lifetime Warranty" },
              { icon: <FaWhatsapp />, label: "Free Towing" },
            ].map((b) => (
              <div
                key={b.label}
                className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-md px-3 py-2 text-sm"
              >
                <span className="text-brand-red text-lg">{b.icon}</span>
                <span className="text-white/80">{b.label}</span>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="lg:col-span-4 hidden lg:block"
        >
          <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-glow">
            <img
              src={IMAGES.workshop1}
              alt="Mechanic working on a car in a professional Melbourne body shop"
              className="w-full h-[460px] object-cover"
              loading="eager"
            />
            <div className="absolute bottom-0 inset-x-0 p-5 bg-gradient-to-t from-black/90 to-transparent">
              <div className="text-xs uppercase tracking-[0.25em] text-brand-red mb-1">
                Today's Status
              </div>
              <div className="text-white font-display text-xl">Open · Accepting Bookings</div>
              <div className="text-white/60 text-sm">{BUSINESS.hours}</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
