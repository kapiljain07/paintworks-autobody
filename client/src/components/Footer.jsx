import { Link } from "react-router-dom";
import { FaFacebookF, FaInstagram, FaTiktok, FaWhatsapp } from "react-icons/fa";
import { FiMapPin, FiPhone, FiMail, FiClock } from "react-icons/fi";
import { BUSINESS } from "../utils/constants";

const Footer = () => {
  return (
    <footer className="bg-brand-dark border-t border-white/10 mt-24">
      <div className="container-px py-14 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-9 h-9 rounded-md bg-brand-red grid place-items-center font-display text-white font-bold">
              PW
            </div>
            <div className="font-display text-lg uppercase tracking-wider">
              Paint<span className="text-brand-red">works</span>
            </div>
          </div>
          <p className="text-white/60 text-sm leading-relaxed">
            Melbourne's trusted panel beaters and spray painters. Insurance-approved
            smash repairs in Moorabbin & Truganina with lifetime workmanship warranty.
          </p>
          <div className="flex gap-3 mt-5">
            <a href={BUSINESS.social.facebook} target="_blank" rel="noreferrer" aria-label="Facebook"
              className="w-9 h-9 rounded-full bg-white/5 hover:bg-brand-red grid place-items-center transition">
              <FaFacebookF />
            </a>
            <a href={BUSINESS.social.instagram} target="_blank" rel="noreferrer" aria-label="Instagram"
              className="w-9 h-9 rounded-full bg-white/5 hover:bg-brand-red grid place-items-center transition">
              <FaInstagram />
            </a>
            <a href={BUSINESS.social.tiktok} target="_blank" rel="noreferrer" aria-label="TikTok"
              className="w-9 h-9 rounded-full bg-white/5 hover:bg-brand-red grid place-items-center transition">
              <FaTiktok />
            </a>
            <a href={BUSINESS.whatsapp} target="_blank" rel="noreferrer" aria-label="WhatsApp"
              className="w-9 h-9 rounded-full bg-white/5 hover:bg-brand-red grid place-items-center transition">
              <FaWhatsapp />
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-sm uppercase tracking-[0.2em] text-brand-red mb-4">Quick Links</h4>
          <ul className="space-y-2 text-white/70 text-sm">
            <li><Link to="/" className="hover:text-white">Home</Link></li>
            <li><Link to="/services" className="hover:text-white">Services</Link></li>
            <li><Link to="/book" className="hover:text-white">Book Appointment</Link></li>
            <li><Link to="/marketing" className="hover:text-white">Stories & Reels</Link></li>
            <li><Link to="/about" className="hover:text-white">About Us</Link></li>
            <li><Link to="/contact" className="hover:text-white">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm uppercase tracking-[0.2em] text-brand-red mb-4">Locations</h4>
          <ul className="space-y-3 text-white/70 text-sm">
            {BUSINESS.locations.map((loc) => (
              <li key={loc.name} className="flex items-start gap-2">
                <FiMapPin className="text-brand-red mt-1 shrink-0" />
                <div>
                  <div className="font-semibold text-white">{loc.name}</div>
                  <div>{loc.address}</div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm uppercase tracking-[0.2em] text-brand-red mb-4">Get in Touch</h4>
          <ul className="space-y-3 text-white/70 text-sm">
            <li className="flex items-center gap-2">
              <FiPhone className="text-brand-red" />
              <a href={`tel:${BUSINESS.phoneTel}`} className="hover:text-white">{BUSINESS.phone}</a>
            </li>
            <li className="flex items-center gap-2">
              <FiMail className="text-brand-red" />
              <a href={`mailto:${BUSINESS.email}`} className="hover:text-white">{BUSINESS.email}</a>
            </li>
            <li className="flex items-center gap-2">
              <FiClock className="text-brand-red" />
              {BUSINESS.hours}
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-px py-5 flex flex-col md:flex-row items-center justify-between text-xs text-white/50">
          <p>© {new Date().getFullYear()} Paintworks Autobody Shop. All rights reserved.</p>
          <p>Auto Body Shop Melbourne · Car Repair Moorabbin · Panel Beater Truganina</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
