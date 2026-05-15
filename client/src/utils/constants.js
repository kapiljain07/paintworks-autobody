export const BUSINESS = {
  name: "Paintworks Autobody Shop",
  tagline: "Melbourne's Trusted Auto Body Repair Experts",
  phone: "+61 3 9554 5555",
  phoneTel: "+61395545555",
  whatsapp: "https://wa.me/6139554555",
  email: "info.pwautobody@gmail.com",
  hours: "Mon–Fri 8am–6pm · Sat 9am–2pm",
  social: {
    instagram: "https://www.instagram.com/paintworksautobody",
    facebook: "https://www.facebook.com/paintworksautobody",
    tiktok: "https://www.tiktok.com/@paintworksautobody",
  },
  locations: [
    {
      name: "Moorabbin",
      address: "Moorabbin VIC 3189, Australia",
      mapEmbed:
        "https://www.google.com/maps?q=Moorabbin+VIC+3189&output=embed",
      mapsLink: "https://maps.google.com/?q=Moorabbin+VIC+3189",
    },
    {
      name: "Truganina",
      address: "Truganina VIC 3029, Australia",
      mapEmbed:
        "https://www.google.com/maps?q=Truganina+VIC+3029&output=embed",
      mapsLink: "https://maps.google.com/?q=Truganina+VIC+3029",
    },
  ],
};

export const SERVICES = [
  {
    id: "express",
    title: "Express Repair",
    icon: "⚡",
    desc: "Get back on the road faster with our streamlined repair process — most minor jobs completed within 48 hours.",
    bullets: ["Same-day quotes", "Priority scheduling", "Quality guaranteed"],
  },
  {
    id: "genuine",
    title: "Genuine Parts",
    icon: "🛠️",
    desc: "We only use manufacturer-approved genuine parts to keep your vehicle's safety, value and warranty intact.",
    bullets: ["OEM parts", "Manufacturer warranty", "No cheap imitations"],
  },
  {
    id: "low-excess",
    title: "Low Excess Repairs",
    icon: "💰",
    desc: "Insurance work made affordable. Reduced or waived excess on eligible claims — saving you hundreds.",
    bullets: ["All major insurers", "Reduced excess", "Easy claim handling"],
  },
  {
    id: "towing",
    title: "Free Towing",
    icon: "🚛",
    desc: "Had an accident? We'll pick up your vehicle from anywhere in Melbourne metro — completely free.",
    bullets: ["24/7 dispatch", "Melbourne metro", "No hidden fees"],
  },
  {
    id: "loss-income",
    title: "Loss of Income Cover",
    icon: "🛡️",
    desc: "Stay on the road while we work. Loss of income or rental cover available for eligible repairs.",
    bullets: ["Hire car options", "Quick approvals", "Reduce downtime"],
  },
  {
    id: "panel-paint",
    title: "Panel Beating & Spray Painting",
    icon: "🎨",
    desc: "Factory-grade colour matching and panel work — restoring your vehicle to showroom condition.",
    bullets: ["Computer colour match", "Baked enamel finish", "Lifetime workmanship"],
  },
];

// Realistic, high-quality stock photos from Unsplash (free to use, no auth required)
export const IMAGES = {
  hero:
    "https://images.unsplash.com/photo-1632823471565-1ecdf5c6da77?auto=format&fit=crop&w=1920&q=80",
  workshop1:
    "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=1200&q=80",
  workshop2:
    "https://images.unsplash.com/photo-1597007030739-6d2e7172ee6c?auto=format&fit=crop&w=1200&q=80",
  paint:
    "https://images.unsplash.com/photo-1632823471565-1ecdf5c6da77?auto=format&fit=crop&w=1200&q=80",
  mechanic:
    "https://images.unsplash.com/photo-1625047509168-a7026f36de04?auto=format&fit=crop&w=1200&q=80",
  garage:
    "https://images.unsplash.com/photo-1486496572940-2bb2341fdbdf?auto=format&fit=crop&w=1200&q=80",
  carDetail:
    "https://images.unsplash.com/photo-1600661653561-629509216228?auto=format&fit=crop&w=1200&q=80",
  panel:
    "https://images.unsplash.com/photo-1605152276897-4f618f831968?auto=format&fit=crop&w=1200&q=80",
  spray:
    "https://images.unsplash.com/photo-1632823471406-4c5c2f3a1f7d?auto=format&fit=crop&w=1200&q=80",
  // Before & After (home "Real Results") — Unsplash License; illustrative stock.
  // Pair 1: David Moffatt — damaged VW Touareg bumper → clean sports car finish.
  before1:
    "https://images.unsplash.com/photo-1655125910196-032bc5a0f610?auto=format&fit=crop&w=1200&q=80",
  after1:
    "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80",
  // Pair 2: Erik Mclean — white car damaged front bumper → clean white SUV.
  before2:
    "https://images.unsplash.com/photo-1760804462351-212877c1d4e5?auto=format&fit=crop&w=1200&q=80",
  after2:
    "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=1200&q=80",
  team:
    "https://images.unsplash.com/photo-1530046339160-ce3e530c7d2f?auto=format&fit=crop&w=1200&q=80",
};

export const REVIEWS = [
  {
    name: "Sarah M.",
    suburb: "Brighton, VIC",
    rating: 5,
    text:
      "Hit a kerb and ruined my front bumper. Paintworks Moorabbin had it looking brand new in 3 days, and dealt with my insurer directly. Couldn't recommend more.",
  },
  {
    name: "James K.",
    suburb: "Point Cook, VIC",
    rating: 5,
    text:
      "Took my Audi here after a side-swipe. The colour match was flawless — you'd never know it had been touched. Professional team at the Truganina shop.",
  },
  {
    name: "Priya S.",
    suburb: "Cheltenham, VIC",
    rating: 5,
    text:
      "Free towing from the accident site, same-day quote, and zero excess on my claim. Honestly the easiest repair experience I've had.",
  },
  {
    name: "Daniel R.",
    suburb: "Werribee, VIC",
    rating: 5,
    text:
      "Brought my work ute in for a major panel job. Finished a day early and at the quoted price. These guys actually care about their craft.",
  },
];

export const TRUST_BADGES = [
  { label: "Insurance Approved", icon: "🏆" },
  { label: "Lifetime Workmanship Warranty", icon: "✅" },
  { label: "I-CAR Trained Technicians", icon: "🎓" },
  { label: "Free Towing 24/7", icon: "🚚" },
  { label: "Genuine OEM Parts", icon: "🔧" },
];
