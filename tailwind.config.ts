import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "var(--color-ink)",
        mist: "var(--color-mist)",
        clay: "var(--color-clay)",
        fern: "var(--color-fern)",
        gold: "var(--color-gold)",
        sand: "var(--color-sand)"
      },
      boxShadow: {
        soft: "0 20px 40px -28px rgba(13, 32, 28, 0.45)",
        card: "0 16px 28px -20px rgba(10, 24, 21, 0.35)"
      },
      borderRadius: {
        smooth: "1.25rem"
      },
      keyframes: {
        rise: {
          "0%": { opacity: "0", transform: "translateY(18px)" },
          "100%": { opacity: "1", transform: "translateY(0)" }
        }
      },
      animation: {
        rise: "rise 640ms ease-out both"
      }
    }
  },
  plugins: []
};

export default config;
