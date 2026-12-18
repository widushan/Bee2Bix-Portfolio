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
        navy: {
          DEFAULT: "#142B3B",
          light: "#1E3F56",
          dark: "#0D1E2A",
        },
        honey: {
          DEFAULT: "#F5B942",
          light: "#F8CB6E",
          dark: "#D99C24",
        },
        "light-grey": "#EAF0F3",
        primary: "#142B3B",
        accent: "#F5B942",
        surface: "#EAF0F3",
      },
      fontFamily: {
        sans: ["var(--font-lexend)", "sans-serif"],
        heading: ["var(--font-saira)", "sans-serif"],
        saira: ["var(--font-saira)", "sans-serif"],
        lexend: ["var(--font-lexend)", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
