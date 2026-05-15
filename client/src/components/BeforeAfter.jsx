import { motion } from "framer-motion";
import { SectionHeader } from "./Section";
import { IMAGES } from "../utils/constants";

const pairs = [
  {
    before: IMAGES.before1,
    after: IMAGES.after1,
    title: "Front Bumper & Impact Repair",
    desc: "Smashed bumper and trim replaced and refinished — colour-matched to factory spec.",
  },
  {
    before: IMAGES.before2,
    after: IMAGES.after2,
    title: "White Vehicle Bumper Restoration",
    desc: "Scuffs and panel damage blended out — clean lines and gloss restored.",
  },
];

const BeforeAfter = () => (
  <section className="section bg-brand-dark">
    <div className="container-px">
      <SectionHeader
        eyebrow="Real Results"
        title="Before & After"
        subtitle="Every repair is finished to OEM standards. Here's the difference our team makes."
      />
      <p className="text-center text-white/45 text-xs max-w-2xl mx-auto -mt-8 mb-10">
        Representative stock photography (Unsplash) for illustration — swap in your own
        workshop before/afters when available.
      </p>
      <div className="grid md:grid-cols-2 gap-8">
        {pairs.map((p, idx) => (
          <motion.div
            key={p.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: idx * 0.1 }}
            className="bg-brand-panel rounded-2xl overflow-hidden border border-white/10"
          >
            <div className="grid grid-cols-2 gap-1 bg-white/5">
              <div className="relative">
                <img
                  src={p.before}
                  alt={`Before: damaged front bumper and bodywork — ${p.title.toLowerCase()} (illustrative stock photo)`}
                  className="w-full h-64 object-cover"
                  loading="lazy"
                />
                <span className="absolute top-3 left-3 bg-black/70 text-white text-xs font-bold uppercase px-2 py-1 rounded">
                  Before
                </span>
              </div>
              <div className="relative">
                <img
                  src={p.after}
                  alt={`After: restored vehicle finish — ${p.title.toLowerCase()} (illustrative stock photo)`}
                  className="w-full h-64 object-cover"
                  loading="lazy"
                />
                <span className="absolute top-3 right-3 bg-brand-red text-white text-xs font-bold uppercase px-2 py-1 rounded">
                  After
                </span>
              </div>
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold uppercase tracking-wide">{p.title}</h3>
              <p className="text-white/60 text-sm mt-2">{p.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default BeforeAfter;
