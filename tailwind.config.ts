import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bgUtility: "#0A0A0C", // Inverted whole website background (Pure Deep Black)
        cardDark: "#141418",  // Inverted card surface (Charcoal Black)
        cardElevated: "#1C1C22",
        cobalt: {
          DEFAULT: "#1040FF", // Deep Cobalt Blue
          dark: "#082FCE",
        },
        blaze: {
          DEFAULT: "#FF5A1F", // Vibrant Blaze Orange
          hover: "#E84A10",
        },
        caution: {
          DEFAULT: "#FFDE4D", // Punchy Caution Yellow
          dark: "#E8C828",
        },
      },
      fontFamily: {
        display: ["var(--font-unbounded)", "Unbounded", "Impact", "sans-serif"],
        body: ["var(--font-jakarta)", "Plus Jakarta Sans", "system-ui", "sans-serif"],
      },
      boxShadow: {
        brutal: "4px 4px 0px #FFFFFF",
        "brutal-sm": "2px 2px 0px #FFFFFF",
        "brutal-lg": "6px 6px 0px #FFFFFF",
        "brutal-xl": "8px 8px 0px #FFFFFF",
        "brutal-black": "4px 4px 0px #000000",
      },
      borderRadius: {
        xl: "0.85rem",
        "2xl": "1.25rem",
        "3xl": "1.75rem",
      },
      borderWidth: {
        "3": "3px",
      },
    },
  },
  plugins: [],
};
export default config;
