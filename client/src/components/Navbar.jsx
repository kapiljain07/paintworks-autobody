import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { FiMenu, FiX, FiPhone } from "react-icons/fi";
import { BUSINESS } from "../utils/constants";

const links = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/marketing", label: "Stories" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        scrolled
          ? "bg-brand-black/90 backdrop-blur-md border-b border-white/10"
          : "bg-transparent"
      }`}
    >
      <nav className="container-px flex items-center justify-between h-16 md:h-20">
        <Link to="/" className="flex items-center gap-2 group" aria-label="Paintworks home">
          <div className="w-9 h-9 rounded-md bg-brand-red grid place-items-center font-display text-white font-bold shadow-glow">
            PW
          </div>
          <div className="leading-tight">
            <div className="font-display text-lg uppercase tracking-wider">
              Paint<span className="text-brand-red">works</span>
            </div>
            <div className="text-[10px] text-white/60 uppercase tracking-[0.2em]">
              Autobody · Melbourne
            </div>
          </div>
        </Link>

        <ul className="hidden lg:flex items-center gap-8">
          {links.map((l) => (
            <li key={l.to}>
              <NavLink
                to={l.to}
                className={({ isActive }) =>
                  `text-sm uppercase font-semibold tracking-wider transition-colors ${
                    isActive ? "text-brand-red" : "text-white/80 hover:text-white"
                  }`
                }
                end={l.to === "/"}
              >
                {l.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="hidden lg:flex items-center gap-3">
          <a
            href={`tel:${BUSINESS.phoneTel}`}
            className="btn-ghost text-sm"
            aria-label="Call Paintworks"
          >
            <FiPhone /> {BUSINESS.phone}
          </a>
          <Link to="/book" className="btn-primary text-sm">
            Book Now
          </Link>
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden text-white text-2xl p-2"
          aria-label="Toggle menu"
        >
          {open ? <FiX /> : <FiMenu />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden overflow-hidden bg-brand-dark border-t border-white/10"
          >
            <ul className="container-px py-4 flex flex-col gap-1">
              {links.map((l) => (
                <li key={l.to}>
                  <NavLink
                    to={l.to}
                    onClick={() => setOpen(false)}
                    className={({ isActive }) =>
                      `block py-3 text-base uppercase font-semibold tracking-wider ${
                        isActive ? "text-brand-red" : "text-white/80"
                      }`
                    }
                    end={l.to === "/"}
                  >
                    {l.label}
                  </NavLink>
                </li>
              ))}
              <div className="flex gap-2 pt-3">
                <a
                  href={`tel:${BUSINESS.phoneTel}`}
                  className="btn-ghost flex-1 text-sm"
                >
                  <FiPhone /> Call
                </a>
                <Link
                  to="/book"
                  onClick={() => setOpen(false)}
                  className="btn-primary flex-1 text-sm"
                >
                  Book Now
                </Link>
              </div>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
