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
        // We are Hard-coding the colors here to prevent errors
        background: "#F9F9F9", // Off-white
        foreground: "#111111", // Black
        border: "#E5E5E5",     // Light Grey
        muted: "#F5F5F5",      
        "muted-foreground": "#757575",
      },
    },
  },
  plugins: [],
};
export default config;