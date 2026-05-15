import { motion } from "framer-motion";
import { FaWhatsapp, FaPhoneAlt } from "react-icons/fa";
import { BUSINESS } from "../utils/constants";

const FloatingCTA = () => {
  return (
    <div className="fixed right-4 bottom-4 z-30 flex flex-col gap-3">
      <motion.a
        href={BUSINESS.whatsapp}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        whileHover={{ scale: 1.06 }}
        className="w-14 h-14 rounded-full bg-[#25D366] grid place-items-center text-white text-2xl shadow-lg shadow-black/40"
      >
        <FaWhatsapp />
        <span className="absolute inline-flex h-full w-full rounded-full bg-[#25D366] opacity-60 animate-ping" />
      </motion.a>
      <motion.a
        href={`tel:${BUSINESS.phoneTel}`}
        aria-label="Call Paintworks"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.55 }}
        whileHover={{ scale: 1.06 }}
        className="w-14 h-14 rounded-full bg-brand-red grid place-items-center text-white text-xl shadow-glow"
      >
        <FaPhoneAlt />
      </motion.a>
    </div>
  );
};

export default FloatingCTA;
