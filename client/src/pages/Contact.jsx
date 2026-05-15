import { Seo } from "../utils/seo.jsx";
import { motion } from "framer-motion";
import { FaPhoneAlt, FaWhatsapp, FaFacebookF, FaInstagram } from "react-icons/fa";
import { FiMail, FiMapPin, FiClock } from "react-icons/fi";
import Locations from "../components/Locations";
import { BUSINESS } from "../utils/constants";

const Contact = () => (
  <>
    <Seo
      title="Contact Paintworks Autobody | Moorabbin & Truganina, Melbourne"
      description="Call, WhatsApp, or visit Paintworks Autobody Shop in Moorabbin or Truganina. Free quotes and free towing across Melbourne metro."
      path="/contact"
    />

    <section className="section bg-brand-black">
      <div className="container-px grid lg:grid-cols-2 gap-10 items-start">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <span className="eyebrow">Contact Us</span>
          <h1 className="heading">Get in <span className="text-brand-red">touch</span></h1>
          <p className="text-white/70 mt-4 leading-relaxed max-w-lg">
            Whether you're after a quote, claim help, or a quick towing dispatch — our team
            is one call away. We respond to every message during business hours.
          </p>

          <div className="mt-8 grid sm:grid-cols-2 gap-3">
            <a href={`tel:${BUSINESS.phoneTel}`} className="card flex items-center gap-3 hover:border-brand-red/40">
              <FaPhoneAlt className="text-brand-red text-xl" />
              <div>
                <div className="text-xs uppercase text-white/50 tracking-wider">Phone</div>
                <div className="font-semibold">{BUSINESS.phone}</div>
              </div>
            </a>
            <a href={BUSINESS.whatsapp} target="_blank" rel="noreferrer" className="card flex items-center gap-3 hover:border-brand-red/40">
              <FaWhatsapp className="text-[#25D366] text-xl" />
              <div>
                <div className="text-xs uppercase text-white/50 tracking-wider">WhatsApp</div>
                <div className="font-semibold">Message us</div>
              </div>
            </a>
            <a href={`mailto:${BUSINESS.email}`} className="card flex items-center gap-3 hover:border-brand-red/40">
              <FiMail className="text-brand-red text-xl" />
              <div>
                <div className="text-xs uppercase text-white/50 tracking-wider">Email</div>
                <div className="font-semibold break-all">{BUSINESS.email}</div>
              </div>
            </a>
            <div className="card flex items-center gap-3">
              <FiClock className="text-brand-red text-xl" />
              <div>
                <div className="text-xs uppercase text-white/50 tracking-wider">Hours</div>
                <div className="font-semibold">{BUSINESS.hours}</div>
              </div>
            </div>
          </div>

          <div className="mt-6 flex gap-3">
            <a href={BUSINESS.social.facebook} target="_blank" rel="noreferrer"
              className="w-11 h-11 rounded-full bg-white/5 hover:bg-brand-red grid place-items-center transition" aria-label="Facebook">
              <FaFacebookF />
            </a>
            <a href={BUSINESS.social.instagram} target="_blank" rel="noreferrer"
              className="w-11 h-11 rounded-full bg-white/5 hover:bg-brand-red grid place-items-center transition" aria-label="Instagram">
              <FaInstagram />
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="card"
        >
          <h2 className="text-2xl font-bold uppercase tracking-wide">Quick Enquiry</h2>
          <p className="text-white/60 text-sm mt-1">
            Need a custom quote? Use our booking form for a free assessment.
          </p>
          <ul className="mt-6 space-y-3 text-white/75 text-sm">
            <li className="flex items-center gap-2">
              <FiMapPin className="text-brand-red" /> Servicing all of Melbourne metro
            </li>
            <li className="flex items-center gap-2">
              <FiClock className="text-brand-red" /> Same-day quotes available
            </li>
            <li className="flex items-center gap-2">
              <FaWhatsapp className="text-[#25D366]" /> Send photos via WhatsApp for instant assessment
            </li>
          </ul>
          <a
            href="/book"
            className="btn-primary mt-8 w-full justify-center"
          >
            Book a Repair Online
          </a>
        </motion.div>
      </div>
    </section>

    <Locations />
  </>
);

export default Contact;
