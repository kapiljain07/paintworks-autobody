/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          black: "#0a0a0a",
          dark: "#141414",
          panel: "#1c1c1f",
          gray: "#2a2a2e",
          light: "#9ca3af",
          red: "#dc2626",
          redDark: "#991b1b",
          accent: "#ef4444",
        },
      },
      fontFamily: {
        display: ["Oswald", "Impact", "system-ui", "sans-serif"],
        body: ["Inter", "system-ui", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 30px rgba(220, 38, 38, 0.35)",
      },
      backgroundImage: {
        "hero-gradient":
          "linear-gradient(120deg, rgba(10,10,10,0.92) 0%, rgba(20,20,20,0.85) 50%, rgba(220,38,38,0.55) 100%)",
        "section-grid":
          "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
      },
      animation: {
        "fade-up": "fadeUp 0.7s ease-out both",
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: 0, transform: "translateY(20px)" },
          "100%": { opacity: 1, transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};
