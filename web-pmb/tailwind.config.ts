import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        "soft-orange": "#FF9F43",
        "warm-peach": "#FFBE76",
        "soft-yellow": "#FBB741",
        "butter-yellow": "#FFFD74",
        charcoal: "#36454F",
      },
      fontFamily: {
        heading: ["var(--font-heading)", "sans-serif"],
        sans: ["var(--font-body)", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
