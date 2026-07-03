import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          purple: "#5B2DA3",
          "purple-dark": "#4A2485",
          "purple-light": "#7B4DBF",
          orange: "#F97316",
          "orange-dark": "#EA580C",
          "orange-light": "#FB923C",
        },
        surface: {
          light: "#F8FAFC",
          muted: "#F1F5F9",
          dark: "#111827",
        },
      },
      fontFamily: {
        heading: ["var(--font-poppins)", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"],
      },
      boxShadow: {
        glass: "0 8px 32px rgba(91, 45, 163, 0.1), 0 1px 0 rgba(255,255,255,0.8) inset",
        card: "0 4px 6px -1px rgba(0,0,0,0.04), 0 12px 32px -4px rgba(91,45,163,0.08)",
        "card-hover": "0 20px 50px -12px rgba(91, 45, 163, 0.22), 0 8px 16px -8px rgba(249,115,22,0.1)",
        glow: "0 0 60px rgba(91, 45, 163, 0.15)",
        "glow-orange": "0 0 40px rgba(249, 115, 22, 0.25)",
      },
      backgroundImage: {
        "gradient-brand": "linear-gradient(135deg, #5B2DA3 0%, #6B3DB8 40%, #F97316 100%)",
        "gradient-hero": "linear-gradient(135deg, rgba(17,24,39,0.75) 0%, rgba(91,45,163,0.85) 45%, rgba(249,115,22,0.65) 100%)",
        "gradient-radial": "radial-gradient(ellipse at center, var(--tw-gradient-stops))",
        "gradient-card": "linear-gradient(145deg, rgba(255,255,255,1) 0%, rgba(248,250,252,1) 100%)",
      },
      borderRadius: {
        "4xl": "2rem",
        "5xl": "2.5rem",
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "float-delayed": "float 6s ease-in-out 2s infinite",
        "pulse-soft": "pulse-soft 4s ease-in-out infinite",
        "gradient-shift": "gradient-shift 8s ease infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
          "50%": { transform: "translateY(-24px) rotate(2deg)" },
        },
        "pulse-soft": {
          "0%, 100%": { opacity: "0.35", transform: "scale(1)" },
          "50%": { opacity: "0.7", transform: "scale(1.05)" },
        },
        "gradient-shift": {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
