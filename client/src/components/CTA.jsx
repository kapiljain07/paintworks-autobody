import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FaPhoneAlt, FaWhatsapp } from "react-icons/fa";
import { FiCalendar } from "react-icons/fi";
import { BUSINESS, IMAGES } from "../utils/constants";

const CTA = () => (
  <section className="relative overflow-hidden">
    <img
      src={IMAGES.workshop2}
      alt="Paintworks Autobody panel beating workshop in Melbourne"
      className="absolute inset-0 w-full h-full object-cover"
      loading="lazy"
    />
    <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/85 to-brand-red/70" />
    <div className="relative container-px py-20 md:py-28 text-center">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="heading max-w-3xl mx-auto"
      >
        Ready to get your car back to <span className="text-brand-red">factory finish</span>?
      </motion.h2>
      <p className="text-white/80 mt-4 max-w-xl mx-auto">
        Get a free, no-obligation quote today. We handle the insurance — you keep driving.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link to="/book" className="btn-primary">
          <FiCalendar /> Book Online
        </Link>
        <a href={`tel:${BUSINESS.phoneTel}`} className="btn-outline">
          <FaPhoneAlt /> {BUSINESS.phone}
        </a>
        <a
          href={BUSINESS.whatsapp}
          target="_blank"
          rel="noreferrer"
          className="btn bg-[#25D366] hover:bg-[#1ebe5c] text-white"
        >
          <FaWhatsapp /> WhatsApp Us
        </a>
      </div>
    </div>
  </section>
);

export default CTA;
