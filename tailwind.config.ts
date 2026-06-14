import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Light maison palette (Gucci / Louis Vuitton register)
        ink: { DEFAULT: "#14110C", soft: "#4A453C" }, // primary text on white
        noir: "#0A0A0A", // rare true-dark surfaces / backdrops / dark buttons
        ivory: "#F5F1EA", // light surface (used as light fills & light text on dark)
        bone: "#FBF9F5", // near-white alt surface
        sand: "#EAE3D7", // subtle deeper surface
        charcoal: "#F1EBE1", // remapped light (safety net for alt sections)
        graphite: "#E8E1D5", // skeleton base
        gold: {
          DEFAULT: "#C8A96B",
          soft: "#D8C29A",
          deep: "#9A7B38", // legible gold for text on white
        },
        silver: "#9C968B",
        cream: "#E1CBAA",
        wine: "#5A2A30",
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Cormorant Garamond", "Georgia", "serif"],
        sans: ["var(--font-sans)", "Jost", "Inter", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        luxe: "0.28em",
        wide2: "0.18em",
      },
      maxWidth: {
        maison: "1600px",
      },
      transitionTimingFunction: {
        luxe: "cubic-bezier(0.22, 1, 0.36, 1)",
        silk: "cubic-bezier(0.65, 0, 0.35, 1)",
      },
      keyframes: {
        shimmer: { "100%": { transform: "translateX(100%)" } },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "fade-up": {
          from: { opacity: "0", transform: "translateY(28px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": { from: { opacity: "0" }, to: { opacity: "1" } },
        "spin-slow": { to: { transform: "rotate(360deg)" } },
        "scroll-hint": {
          "0%": { transform: "translateY(-100%)", opacity: "0" },
          "40%": { opacity: "1" },
          "100%": { transform: "translateY(100%)", opacity: "0" },
        },
      },
      animation: {
        shimmer: "shimmer 1.8s infinite",
        marquee: "marquee 36s linear infinite",
        "marquee-fast": "marquee 22s linear infinite",
        "fade-up": "fade-up 0.8s cubic-bezier(0.22,1,0.36,1) both",
        "fade-in": "fade-in 1.2s ease both",
        "spin-slow": "spin-slow 14s linear infinite",
        "scroll-hint": "scroll-hint 2.4s cubic-bezier(0.65,0,0.35,1) infinite",
      },
    },
  },
  plugins: [],
};

export default config;
