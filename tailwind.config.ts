import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["Montserrat", "sans-serif"],
        sans: ["Montserrat", "sans-serif"],
      },
      colors: {
        violet: {
          DEFAULT: "#5847FF",
          light: "#7B6FFF",
          dim: "#EAE8FF",
          "dark-dim": "#1A1730",
        },
        ink: {
          DEFAULT: "#0C0C0E",
          dark: "#F0EDE6",
        },
        cream: {
          DEFAULT: "#F6F1E9",
          dark: "#0C0C0E",
        },
        surface: {
          DEFAULT: "#FDFBF8",
          dark: "#111114",
        },
        card: {
          DEFAULT: "#FFFFFF",
          dark: "#18181C",
        },
        muted: {
          DEFAULT: "#6B6B78",
          dark: "#8A8A97",
        },
      },
      letterSpacing: {
        tighter: "-0.04em",
        tight: "-0.03em",
        snug: "-0.02em",
      },
      animation: {
        "pulse-green": "pulse-green 2s infinite",
        "fade-up": "fadeUp 0.7s ease forwards",
      },
      keyframes: {
        "pulse-green": {
          "0%, 100%": { opacity: "1", boxShadow: "0 0 0 0 rgba(34,197,94,0.4)" },
          "50%": { opacity: "0.8", boxShadow: "0 0 0 6px rgba(34,197,94,0)" },
        },
        fadeUp: {
          from: { opacity: "0", transform: "translateY(24px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
      backgroundImage: {
        "grid-pattern":
          "linear-gradient(rgba(12,12,14,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(12,12,14,0.06) 1px, transparent 1px)",
      },
      backgroundSize: {
        grid: "64px 64px",
      },
    },
  },
  plugins: [],
};

export default config;
