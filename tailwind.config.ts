import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        green: {
          900: "var(--green-900)",
          800: "#0E4D36",
          700: "var(--green-700)",
          600: "#1B6B4F",
          100: "#E6EFEA",
          50: "#F2F7F4",
        },
        gold: {
          DEFAULT: "var(--gold)",
          light: "var(--gold-light)",
          dark: "#A6841A",
          50: "#FBF7E9",
        },
        surface: {
          white: "var(--white)",
          soft: "var(--bg-soft)",
        },
      },
      fontFamily: {
        heading: ["var(--font-oswald)", "sans-serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        urdu: ["var(--font-urdu)", "serif"],
      },
      boxShadow: {
        card: "0 4px 20px -2px rgba(11, 61, 46, 0.08)",
        "card-hover": "0 12px 28px -4px rgba(11, 61, 46, 0.14)",
      },
      borderRadius: {
        card: "1rem",
      },
    },
  },
  plugins: [],
};

export default config;

