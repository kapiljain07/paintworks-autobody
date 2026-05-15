import { TRUST_BADGES } from "../utils/constants";

const TrustBar = () => (
  <section className="bg-brand-dark border-y border-white/10">
    <div className="container-px py-6 flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
      {TRUST_BADGES.map((b) => (
        <div
          key={b.label}
          className="flex items-center gap-2 text-white/70 text-sm"
        >
          <span className="text-xl">{b.icon}</span>
          <span className="uppercase tracking-wider font-semibold">{b.label}</span>
        </div>
      ))}
    </div>
  </section>
);

export default TrustBar;
