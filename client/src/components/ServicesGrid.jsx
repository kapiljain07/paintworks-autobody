import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { SectionHeader } from "./Section";
import { SERVICES } from "../utils/constants";

const ServicesGrid = ({ limit }) => {
  const items = limit ? SERVICES.slice(0, limit) : SERVICES;
  return (
    <section className="section bg-brand-black relative">
      <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />
      <div className="container-px relative">
        <SectionHeader
          eyebrow="What We Do"
          title="Premium Auto Body Services"
          subtitle="From minor scratches to major collision repairs — Paintworks restores your vehicle to factory condition with insurance-approved workmanship."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((s, i) => (
            <motion.div
              key={s.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              className="card group"
            >
              <div className="text-4xl mb-4">{s.icon}</div>
              <h3 className="text-xl font-bold uppercase tracking-wide mb-2">
                {s.title}
              </h3>
              <p className="text-white/65 text-sm leading-relaxed mb-4">
                {s.desc}
              </p>
              <ul className="space-y-1.5 mb-5">
                {s.bullets.map((b) => (
                  <li
                    key={b}
                    className="text-sm text-white/70 flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 bg-brand-red rounded-full" />
                    {b}
                  </li>
                ))}
              </ul>
              <Link
                to="/book"
                className="text-brand-red text-sm font-semibold uppercase tracking-wider inline-flex items-center gap-1 group-hover:gap-2 transition-all"
              >
                Book this service →
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesGrid;
