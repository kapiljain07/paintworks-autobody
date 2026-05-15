import { Seo } from "../utils/seo.jsx";
import { motion } from "framer-motion";
import { SectionHeader } from "../components/Section";
import Reviews from "../components/Reviews";
import CTA from "../components/CTA";
import { IMAGES } from "../utils/constants";

const stats = [
  { value: "10+", label: "Years in business" },
  { value: "8,400+", label: "Vehicles repaired" },
  { value: "4.9★", label: "Customer rating" },
  { value: "100%", label: "Workmanship warranty" },
];

const About = () => (
  <>
    <Seo
      title="About Paintworks Autobody Shop | Melbourne Panel Beaters"
      description="Family-run Melbourne smash repair business with workshops in Moorabbin and Truganina. I-CAR trained technicians, insurance approved, lifetime workmanship warranty."
      path="/about"
    />

    <section className="relative py-20 md:py-28 overflow-hidden">
      <img
        src={IMAGES.team}
        alt="Paintworks Autobody team in their Melbourne workshop"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/95 to-black/70" />
      <div className="relative container-px max-w-3xl">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="eyebrow"
        >
          About Us
        </motion.span>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="heading"
        >
          Melbourne's <span className="text-brand-red">family-run</span> autobody experts.
        </motion.h1>
        <p className="text-white/75 mt-5 text-lg leading-relaxed">
          Paintworks started as a one-bay panel shop in Moorabbin and grew, repair by repair,
          into one of Melbourne's most trusted collision centres. Today our two workshops
          across Moorabbin and Truganina handle insurance and private repairs for thousands
          of drivers every year — without ever losing the craft and care we started with.
        </p>
      </div>
    </section>

    <section className="bg-brand-dark border-y border-white/10">
      <div className="container-px py-12 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
        {stats.map((s) => (
          <div key={s.label}>
            <div className="font-display text-4xl md:text-5xl text-brand-red">{s.value}</div>
            <div className="text-xs uppercase tracking-[0.2em] text-white/60 mt-2">
              {s.label}
            </div>
          </div>
        ))}
      </div>
    </section>

    <section className="section">
      <div className="container-px grid lg:grid-cols-2 gap-10 items-center">
        <img
          src={IMAGES.mechanic}
          alt="Paintworks technician inspecting a repair in the workshop"
          className="rounded-2xl object-cover w-full h-[460px] border border-white/10"
          loading="lazy"
        />
        <div>
          <span className="eyebrow">Our Promise</span>
          <h2 className="heading">Honest work. Factory finish. No surprises.</h2>
          <p className="text-white/70 mt-4">
            We believe great repair work shouldn't come with stress. That's why every job at
            Paintworks comes with a written quote, transparent timelines, ongoing updates,
            and a lifetime workmanship warranty. From a small bumper scuff to a full chassis
            rebuild — we treat every car like it's our own.
          </p>
          <ul className="mt-6 grid sm:grid-cols-2 gap-3">
            {[
              "I-CAR trained technicians",
              "Downdraft spray booths",
              "Computer colour matching",
              "Genuine OEM parts",
              "Insurance specialists",
              "Free metro towing",
            ].map((p) => (
              <li
                key={p}
                className="bg-white/5 border border-white/10 rounded-md px-3 py-2 text-sm text-white/80"
              >
                ✓ {p}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>

    <Reviews />
    <CTA />
  </>
);

export default About;
