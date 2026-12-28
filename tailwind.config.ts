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
        cream: {
          DEFAULT: "#FAF8F4",
          hero: "#EFEDE8",
          sand: "#F2EEE6",
          warm: "#FFFCF3",
        },
        ink: {
          DEFAULT: "#141414",
          deep: "#111111",
          secondary: "#4A4640",
          muted: "#8C877E",
        },
        accent: {
          DEFAULT: "var(--brand-accent, #FF5A36)",
          kringle: "var(--brand-accent-strong, #FF4D1A)",
        },
        pastel: {
          yellow: "#FFE27A",
          blue: "#CFE3FF",
          pink: "#FFD0E4",
          mint: "#CDEFD9",
        },
      },
      fontFamily: {
        display: ["var(--font-bricolage)", "system-ui", "sans-serif"],
        sans: ["var(--font-dm-sans)", "var(--font-geist)", "system-ui", "sans-serif"],
        serif: ["var(--font-newsreader)", "Georgia", "serif"],
      },
      borderRadius: {
        card: "28px",
        stage: "32px",
        banner: "40px",
      },
      boxShadow: {
        badge: "0px 1px 1px 0px rgba(20, 20, 20, 0.04), 0px 12px 28px -14px rgba(20, 20, 20, 0.28)",
        card: "inset 0 0 0 1px rgba(20, 20, 20, 0.06), 0 14px 40px -28px rgba(20, 20, 20, 0.18)",
        stage: "0px 1px 2px 0px rgba(20, 20, 20, 0.05), 0px 40px 80px -48px rgba(20, 20, 20, 0.45)",
      },
    },
  },
  plugins: [],
};

export default config;
