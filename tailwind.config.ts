import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        stone: "#F3F5FA",
        "stone-alt": "#E8ECF5",
        paper: "#FFFFFF",
        ink: "#0F1E3D",
        "ink-soft": "#54607A",
        gold: "#F0AC1F",
        "gold-soft": "#FFD97A",
        navy: "#0A1F44",
        "navy-light": "#153268",
        "navy-mid": "#1B3E8C",
        line: "#D7DEEA",
        "cat-green": "#1F8A44",
        "cat-green-soft": "#E6F4EA",
        "cat-blue": "#1565C0",
        "cat-blue-soft": "#E7F0FC",
        "cat-orange": "#E4572E",
        "cat-orange-soft": "#FDEBE5",
        "cat-amber": "#8A5A22",
        "cat-amber-soft": "#F3E8D8",
      },
      fontFamily: {
        display: ["var(--font-poppins)", "sans-serif"],
        sans: ["var(--font-inter)", "sans-serif"],
      },
      maxWidth: {
        wrap: "1160px",
      },
      keyframes: {
        rise: {
          from: { transform: "translateY(70px)", opacity: "0" },
          to: { transform: "translateY(0)", opacity: "1" },
        },
        fadein: {
          to: { opacity: "1" },
        },
      },
      animation: {
        rise: "rise 2.4s cubic-bezier(.2,.8,.25,1) forwards",
        fadein: "fadein 1s ease forwards 1.6s",
      },
    },
  },
  plugins: [],
};

export default config;
