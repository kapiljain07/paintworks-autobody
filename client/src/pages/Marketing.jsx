import { Seo } from "../utils/seo.jsx";
import { motion } from "framer-motion";
import { FaInstagram, FaFacebookF, FaTiktok } from "react-icons/fa";
import { SectionHeader } from "../components/Section";
import InstagramFeed from "../components/InstagramFeed";
import { IMAGES, BUSINESS } from "../utils/constants";

const ideas = [
  {
    icon: "🎬",
    title: "Before/After Repair Reels",
    desc: "Side-by-side transformations of dented panels turning into showroom-finish bodies — the most-shared content format in the auto repair niche.",
    platforms: ["Instagram Reels", "TikTok", "YouTube Shorts"],
  },
  {
    icon: "🔧",
    title: "Workshop Behind-the-Scenes",
    desc: "Time-lapse spray-booth shots, colour-matching close-ups, technicians at work — content that builds trust and humanises the brand.",
    platforms: ["Instagram Stories", "Facebook"],
  },
  {
    icon: "💬",
    title: "Customer Testimonial Videos",
    desc: "30-second clips of happy customers picking up their cars. Authentic and high-converting for local audiences.",
    platforms: ["Instagram", "Facebook", "Google Business"],
  },
  {
    icon: "💥",
    title: "Damage Transformation Stories",
    desc: "Document a full repair journey from accident scene to finished delivery. Pin as a Story Highlight to build long-form trust.",
    platforms: ["Instagram Stories", "TikTok"],
  },
  {
    icon: "📚",
    title: "Educational Tips",
    desc: "How insurance excess works, what to do after an accident, how to spot bad paintwork. Saves & shares = local authority.",
    platforms: ["Reels", "Facebook posts"],
  },
  {
    icon: "🎯",
    title: "Hyper-Local Facebook Ads",
    desc: "10–25 km radius targeting Moorabbin / Truganina suburbs. Lead-gen ads pointing to the booking form convert best.",
    platforms: ["Facebook Ads", "Instagram Ads"],
  },
];

const platforms = [
  { icon: <FaInstagram />, name: "Instagram", color: "from-pink-500 to-yellow-400", desc: "Reels & high-quality before/after shots" },
  { icon: <FaFacebookF />, name: "Facebook", color: "from-blue-600 to-blue-400", desc: "Local lead-gen ads & community engagement" },
  { icon: <FaTiktok />, name: "TikTok", color: "from-pink-600 to-cyan-400", desc: "Viral short-form workshop content" },
];

const Marketing = () => (
  <>
    <Seo
      title="Stories & Reels | Paintworks Autobody Melbourne Social Media"
      description="See our latest repair reels, customer transformations, and workshop behind-the-scenes from Paintworks Autobody Melbourne."
      path="/marketing"
    />

    <section className="relative py-20 md:py-28 overflow-hidden">
      <img
        src={IMAGES.spray}
        alt="Paintworks Autobody social media content production — spray painting close-up"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/95 to-brand-red/40" />
      <div className="relative container-px max-w-3xl">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="eyebrow"
        >
          Stories & Reels
        </motion.span>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="heading"
        >
          Real repairs. <span className="text-brand-red">Real reels.</span>
        </motion.h1>
        <p className="text-white/75 mt-5 text-lg leading-relaxed">
          Daily content from Melbourne's most-followed panel beaters. Follow along for
          before/after transformations, customer stories, and behind-the-scenes footage.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <a href={BUSINESS.social.instagram} target="_blank" rel="noreferrer" className="btn-primary">
            <FaInstagram /> Follow on Instagram
          </a>
          <a href={BUSINESS.social.tiktok} target="_blank" rel="noreferrer" className="btn-outline">
            <FaTiktok /> Watch on TikTok
          </a>
        </div>
      </div>
    </section>

    <section className="section bg-brand-dark">
      <div className="container-px">
        <SectionHeader
          eyebrow="Where to Find Us"
          title="Our Social Channels"
          subtitle="Follow us across the platforms where Melbourne's drivers spend their time."
        />
        <div className="grid md:grid-cols-3 gap-5">
          {platforms.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="card"
            >
              <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${p.color} grid place-items-center text-white text-2xl`}>
                {p.icon}
              </div>
              <h3 className="mt-4 text-xl font-bold uppercase tracking-wide">{p.name}</h3>
              <p className="text-white/65 text-sm mt-1">{p.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    <section className="section bg-brand-black">
      <div className="container-px">
        <SectionHeader
          eyebrow="Content Strategy"
          title="What We Post"
          subtitle="Six proven content pillars that grow our audience and book more local repairs every month."
        />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {ideas.map((it, i) => (
            <motion.div
              key={it.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className="card"
            >
              <div className="text-3xl mb-3">{it.icon}</div>
              <h3 className="text-lg font-bold uppercase tracking-wide">{it.title}</h3>
              <p className="text-white/65 text-sm mt-2">{it.desc}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {it.platforms.map((p) => (
                  <span
                    key={p}
                    className="bg-brand-red/10 border border-brand-red/30 text-brand-red text-[11px] uppercase tracking-wider px-2 py-1 rounded"
                  >
                    {p}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    <InstagramFeed />

    <section className="bg-gradient-to-r from-brand-red to-brand-redDark">
      <div className="container-px py-16 text-center">
        <h2 className="heading">Follow us for the latest repairs & offers</h2>
        <p className="text-white/90 mt-3">
          New reels every week. Exclusive offers for our followers.
        </p>
        <div className="mt-6 flex flex-wrap gap-3 justify-center">
          <a href={BUSINESS.social.instagram} target="_blank" rel="noreferrer"
            className="btn bg-white text-brand-redDark hover:bg-white/90">
            <FaInstagram /> Follow on Instagram
          </a>
          <a href={BUSINESS.social.facebook} target="_blank" rel="noreferrer"
            className="btn bg-black/30 hover:bg-black/40 text-white">
            <FaFacebookF /> Like on Facebook
          </a>
        </div>
      </div>
    </section>
  </>
);

export default Marketing;
