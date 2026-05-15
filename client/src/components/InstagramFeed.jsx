import { motion } from "framer-motion";
import { FaInstagram, FaFacebookF, FaTiktok } from "react-icons/fa";
import { SectionHeader } from "./Section";
import { BUSINESS, IMAGES } from "../utils/constants";

const tiles = [
  IMAGES.workshop1,
  IMAGES.paint,
  IMAGES.spray,
  IMAGES.panel,
  IMAGES.mechanic,
  IMAGES.carDetail,
  IMAGES.workshop2,
  IMAGES.garage,
];

const InstagramFeed = () => (
  <section className="section bg-brand-black">
    <div className="container-px">
      <SectionHeader
        eyebrow="Follow Our Work"
        title="@paintworksautobody"
        subtitle="Daily before/after reels, behind-the-scenes from the workshop, and customer transformations."
      />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
        {tiles.map((src, i) => (
          <motion.a
            key={i}
            href={BUSINESS.social.instagram}
            target="_blank"
            rel="noreferrer"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: i * 0.05 }}
            className="relative aspect-square overflow-hidden rounded-lg group"
          >
            <img
              src={src}
              alt={`Paintworks Autobody Instagram post ${i + 1} — workshop and repair photos`}
              className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/60 grid place-items-center transition">
              <FaInstagram className="text-white text-3xl opacity-0 group-hover:opacity-100 transition" />
            </div>
          </motion.a>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3">
        <a
          href={BUSINESS.social.instagram}
          target="_blank"
          rel="noreferrer"
          className="btn-primary"
        >
          <FaInstagram /> Follow on Instagram
        </a>
        <a
          href={BUSINESS.social.facebook}
          target="_blank"
          rel="noreferrer"
          className="btn-outline"
        >
          <FaFacebookF /> Like on Facebook
        </a>
        <a
          href={BUSINESS.social.tiktok}
          target="_blank"
          rel="noreferrer"
          className="btn-ghost"
        >
          <FaTiktok /> Watch on TikTok
        </a>
      </div>
    </div>
  </section>
);

export default InstagramFeed;
