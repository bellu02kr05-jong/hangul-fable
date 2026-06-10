import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: "var(--paper)",
        ink: "var(--ink)",
        cream: "var(--cream)",
        sky: "var(--sky)",
        peach: "var(--peach)",
        mint: "var(--mint)",
        butter: "var(--butter)",
        grape: "var(--grape)",
        gold: "var(--gold)",
      },
      fontFamily: {
        round: ["var(--font-round)", "system-ui", "sans-serif"],
        hand: ["var(--font-hand)", "var(--font-round)", "cursive"],
      },
      boxShadow: {
        card: "0 8px 0 0 rgba(0,0,0,0.10), 0 14px 30px -8px rgba(60,40,20,0.30)",
        pop: "0 6px 0 0 rgba(0,0,0,0.12)",
        soft: "0 10px 28px -10px rgba(60,40,20,0.35)",
      },
      borderRadius: {
        chunk: "1.75rem",
      },
      keyframes: {
        "bob": {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
        "wiggle": {
          "0%,100%": { transform: "rotate(-3deg)" },
          "50%": { transform: "rotate(3deg)" },
        },
      },
      animation: {
        bob: "bob 2.4s ease-in-out infinite",
        wiggle: "wiggle 0.5s ease-in-out 2",
      },
    },
  },
  plugins: [],
};
export default config;
