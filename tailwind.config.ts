import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        // Authentic AXA-inspired palette: deep navy + signal red on clean white.
        // Tuned so this reads as a fun internal game, not an official AXA product.
        axa: {
          blue: "#00008F", // AXA primary navy
          blueDeep: "#00005B",
          blue600: "#2B2BC0",
          blue300: "#8A8AE6",
          red: "#FF1721", // AXA signal red
          redDeep: "#D10510",
          ink: "#10102E", // near-black navy for text
          cream: "#F6F6F2",
          sand: "#ECEAE1",
          // Dark-navy theme surfaces
          bg: "#00042A", // deepest page background
          panel: "#0A1560", // card / panel navy
          panelSoft: "#12206E",
          line: "#33409A", // subtle borders on navy
          mute: "#AEB6E6", // secondary light text
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
      },
      keyframes: {
        shake: {
          "10%, 90%": { transform: "translate3d(-1px, 0, 0)" },
          "20%, 80%": { transform: "translate3d(2px, 0, 0)" },
          "30%, 50%, 70%": { transform: "translate3d(-4px, 0, 0)" },
          "40%, 60%": { transform: "translate3d(4px, 0, 0)" },
        },
        "pulse-fast": {
          "0%, 100%": { opacity: "1", transform: "scale(1)" },
          "50%": { opacity: "0.6", transform: "scale(1.08)" },
        },
        "float-slow": {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        "flag-wave": {
          "0%, 100%": { transform: "skewX(0deg) scaleY(1)" },
          "50%": { transform: "skewX(-4deg) scaleY(0.98)" },
        },
        draw: {
          to: { strokeDashoffset: "0" },
        },
        shimmer: {
          "0%": { transform: "translateX(-120%)" },
          "100%": { transform: "translateX(220%)" },
        },
        "spin-slow": {
          to: { transform: "rotate(360deg)" },
        },
      },
      animation: {
        shake: "shake 0.5s cubic-bezier(.36,.07,.19,.97) both",
        "pulse-fast": "pulse-fast 0.6s ease-in-out infinite",
        "float-slow": "float-slow 4s ease-in-out infinite",
        "flag-wave": "flag-wave 2.2s ease-in-out infinite",
        shimmer: "shimmer 2.4s ease-in-out infinite",
        "spin-slow": "spin-slow 14s linear infinite",
      },
      boxShadow: {
        card: "0 24px 60px -18px rgba(0, 0, 143, 0.28)",
        soft: "0 8px 30px -12px rgba(0, 0, 143, 0.18)",
      },
    },
  },
  plugins: [],
};
export default config;
