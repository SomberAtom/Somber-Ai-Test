import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./data/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        obsidian: "#091413",
        forest: "#285A48",
        emerald: "#408A71",
        mint: "#B0E4CC"
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(64, 138, 113, 0.35), 0 0 40px rgba(64, 138, 113, 0.18)",
        soft: "0 24px 80px rgba(9, 20, 19, 0.45)"
      },
      backgroundImage: {
        "hero-grid":
          "linear-gradient(rgba(176,228,204,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(176,228,204,0.06) 1px, transparent 1px)"
      },
      animation: {
        float: "float 8s ease-in-out infinite",
        pulseGlow: "pulseGlow 5s ease-in-out infinite",
        fadeRise: "fadeRise 0.8s ease forwards"
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" }
        },
        pulseGlow: {
          "0%, 100%": { boxShadow: "0 0 0 1px rgba(64, 138, 113, 0.35), 0 0 36px rgba(64, 138, 113, 0.12)" },
          "50%": { boxShadow: "0 0 0 1px rgba(64, 138, 113, 0.55), 0 0 58px rgba(64, 138, 113, 0.24)" }
        },
        fadeRise: {
          from: { opacity: "0", transform: "translateY(26px)" },
          to: { opacity: "1", transform: "translateY(0)" }
        }
      }
    }
  },
  plugins: []
};

export default config;
