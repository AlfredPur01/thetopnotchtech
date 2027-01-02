import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          navy: "#0A1628",
          blue: "#0F33A5",
          bright: "#0070FD",
          orange: "#C2410C",
          light: "#F5F7FA",
          muted: "#6B7280",
        },
      },
      fontFamily: {
        display: ["var(--font-plus-jakarta-sans)"],
        sans: ["var(--font-inter)"],
      },
      maxWidth: {
        "7xl": "80rem",
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};

export default config;
