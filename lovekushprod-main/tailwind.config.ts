import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "sans-serif"],
      },
      colors: {
        orange: {
          DEFAULT: "#F5500A",
          50: "#FFF3EE",
          100: "#FFE0D0",
          500: "#F5500A",
          600: "#D44208",
          dim: "rgba(245,80,10,0.15)",
        },
        bg: {
          DEFAULT: "#0A0A0A",
          surface: "#111111",
          surface2: "#1A1A1A",
        },
      },
      animation: {
        ticker: "ticker 28s linear infinite",
        breathe: "breathe 4s ease-in-out infinite",
        "fade-up": "fadeUp 0.7s ease forwards",
        "slide-up": "slideUp 0.7s cubic-bezier(.16,1,.3,1) forwards",
        "pulse-dot": "pulseDot 2s infinite",
      },
      keyframes: {
        ticker: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
        breathe: {
          "0%,100%": { transform: "scale(1)", opacity: "0.5" },
          "50%": { transform: "scale(1.3)", opacity: "1" },
        },
        fadeUp: {
          from: { opacity: "0", transform: "translateY(20px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        slideUp: {
          from: { opacity: "0", transform: "translateY(60px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        pulseDot: {
          "0%,100%": { opacity: "1", transform: "scale(1)" },
          "50%": { opacity: "0.5", transform: "scale(0.8)" },
        },
      },
      borderRadius: {
        "4xl": "2rem",
      },
    },
  },
  plugins: [],
};

export default config;
