import { motion } from "framer-motion";
import { FaStar, FaQuoteLeft } from "react-icons/fa";
import { SectionHeader } from "./Section";
import { REVIEWS } from "../utils/constants";

const Reviews = () => (
  <section className="section bg-brand-black relative">
    <div className="container-px">
      <SectionHeader
        eyebrow="What Customers Say"
        title="Real Reviews from Real Drivers"
        subtitle="Rated 4.9/5 across Google and Facebook by Melbourne motorists."
      />
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
        {REVIEWS.map((r, i) => (
          <motion.figure
            key={r.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="card flex flex-col"
          >
            <FaQuoteLeft className="text-brand-red text-2xl mb-3" />
            <div className="flex gap-1 mb-3 text-yellow-400">
              {Array.from({ length: r.rating }).map((_, idx) => (
                <FaStar key={idx} />
              ))}
            </div>
            <blockquote className="text-white/75 text-sm leading-relaxed flex-1">
              "{r.text}"
            </blockquote>
            <figcaption className="mt-4 pt-4 border-t border-white/10">
              <div className="font-semibold">{r.name}</div>
              <div className="text-white/50 text-xs">{r.suburb}</div>
            </figcaption>
          </motion.figure>
        ))}
      </div>
    </div>
  </section>
);

export default Reviews;
