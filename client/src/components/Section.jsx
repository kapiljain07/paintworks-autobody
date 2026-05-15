import { motion } from "framer-motion";

export const SectionHeader = ({ eyebrow, title, subtitle, center = true }) => (
  <div className={`mb-12 ${center ? "text-center max-w-2xl mx-auto" : ""}`}>
    {eyebrow && <span className="eyebrow">{eyebrow}</span>}
    <h2 className="heading">{title}</h2>
    {subtitle && (
      <p className="text-white/60 mt-4 text-base md:text-lg leading-relaxed">
        {subtitle}
      </p>
    )}
  </div>
);

export const FadeIn = ({ children, delay = 0, y = 30, className = "" }) => (
  <motion.div
    initial={{ opacity: 0, y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.2 }}
    transition={{ duration: 0.6, delay, ease: "easeOut" }}
    className={className}
  >
    {children}
  </motion.div>
);
