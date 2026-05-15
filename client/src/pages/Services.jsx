import { Seo } from "../utils/seo.jsx";
import { motion } from "framer-motion";
import ServicesGrid from "../components/ServicesGrid";
import CTA from "../components/CTA";
import { IMAGES, SERVICES } from "../utils/constants";

const Services = () => {
  return (
    <>
      <Seo
        title="Auto Body Services Melbourne | Express Repair, Spray Painting, Towing"
        description="Full-service Melbourne panel beaters: express collision repair, spray painting, insurance claims, free towing, genuine parts and loss-of-income cover."
        path="/services"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          itemListElement: SERVICES.map((s, i) => ({
            "@type": "ListItem",
            position: i + 1,
            item: { "@type": "Service", name: s.title, description: s.desc },
          })),
        }}
      />

      <section className="relative py-20 md:py-28 overflow-hidden">
        <img
          src={IMAGES.workshop2}
          alt="Inside Paintworks Autobody panel and paint workshop"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/85 to-brand-red/40" />
        <div className="relative container-px text-center">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="eyebrow"
          >
            Our Services
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="heading"
          >
            Auto Body Services in <span className="text-brand-red">Melbourne</span>
          </motion.h1>
          <p className="text-white/70 mt-4 max-w-2xl mx-auto">
            Every service backed by our lifetime workmanship warranty and approved by all
            major insurers.
          </p>
        </div>
      </section>

      <ServicesGrid />

      <section className="section bg-brand-dark">
        <div className="container-px grid lg:grid-cols-2 gap-10 items-center">
          <img
            src={IMAGES.paint}
            alt="Spray painting an auto body panel in a Melbourne workshop"
            className="rounded-2xl object-cover w-full h-[420px] border border-white/10"
            loading="lazy"
          />
          <div>
            <span className="eyebrow">Why Paintworks</span>
            <h2 className="heading">Built on craft. Backed by warranty.</h2>
            <p className="text-white/70 mt-4">
              For over a decade, Paintworks has been Melbourne's go-to for collision repair —
              combining I-CAR-trained technicians with the latest computer colour-matching
              and downdraft spray booths. We don't cut corners; we make corners disappear.
            </p>
            <ul className="mt-6 space-y-3">
              {[
                "Approved repairer for all major insurers (RACV, AAMI, Allianz, Suncorp)",
                "Computer paint colour matching for flawless blends",
                "Genuine OEM parts with full manufacturer warranty",
                "Free pickup, drop-off & towing across Melbourne metro",
                "Lifetime workmanship warranty on every repair",
              ].map((p) => (
                <li key={p} className="flex gap-3 text-white/80">
                  <span className="text-brand-red mt-1">✓</span>
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
};

export default Services;
