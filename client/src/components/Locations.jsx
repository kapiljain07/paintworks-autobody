import { FiMapPin, FiPhone, FiClock } from "react-icons/fi";
import { SectionHeader } from "./Section";
import { BUSINESS } from "../utils/constants";

const Locations = () => (
  <section id="locations" className="section bg-brand-dark">
    <div className="container-px">
      <SectionHeader
        eyebrow="Visit Us"
        title="Two Melbourne Locations"
        subtitle="Drop in for a free quote or request a free tow from anywhere across Melbourne metro."
      />
      <div className="grid md:grid-cols-2 gap-6">
        {BUSINESS.locations.map((loc) => (
          <div
            key={loc.name}
            className="bg-brand-panel border border-white/10 rounded-2xl overflow-hidden"
          >
            <div className="aspect-video bg-brand-gray">
              <iframe
                title={`Paintworks Autobody ${loc.name} location map`}
                src={loc.mapEmbed}
                width="100%"
                height="100%"
                style={{ border: 0, filter: "invert(0.9) hue-rotate(180deg)" }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <div className="p-6">
              <h3 className="text-2xl font-bold uppercase tracking-wide">
                Paintworks <span className="text-brand-red">{loc.name}</span>
              </h3>
              <ul className="mt-4 space-y-2 text-white/70 text-sm">
                <li className="flex items-center gap-2">
                  <FiMapPin className="text-brand-red" /> {loc.address}
                </li>
                <li className="flex items-center gap-2">
                  <FiPhone className="text-brand-red" />
                  <a href={`tel:${BUSINESS.phoneTel}`} className="hover:text-white">
                    {BUSINESS.phone}
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <FiClock className="text-brand-red" /> {BUSINESS.hours}
                </li>
              </ul>
              <a
                href={loc.mapsLink}
                target="_blank"
                rel="noreferrer"
                className="btn-outline mt-5 text-sm"
              >
                Get Directions →
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Locations;
