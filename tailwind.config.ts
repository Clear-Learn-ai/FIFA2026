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
        // FIFA 2026 Brand Colors
        fifa: {
          primary: "#B4975A", // FIFA Gold
          secondary: "#00205B", // FIFA Dark Blue
          accent: "#E4002B", // FIFA Red
        },
        // Toronto Cultural Colors (Playful & Vibrant)
        toronto: {
          blue: "#00B2A9", // Teal
          red: "#FF6B6B", // Coral Red
          yellow: "#FFD93D", // Sunshine Yellow
          green: "#6BCB77", // Fresh Green
          purple: "#9D84B7", // Lavender
          orange: "#FF8C42", // Orange
          pink: "#FF6FB5", // Pink
        },
        // Neighborhood Theme Colors
        neighborhood: {
          portugal: "#FF4646", // Portuguese Red
          italy: "#00843D", // Italian Green
          greece: "#0D5EAF", // Greek Blue
          china: "#DE2910", // Chinese Red
          india: "#FF9933", // Saffron
          korea: "#003478", // Korean Blue
          caribbean: "#FCD116", // Caribbean Gold
          middle_east: "#CE1126", // Middle Eastern Red
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-poppins)", "system-ui", "sans-serif"],
      },
      animation: {
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "bounce-slow": "bounce 2s infinite",
        "float": "float 3s ease-in-out infinite",
        "glow": "glow 2s ease-in-out infinite alternate",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        glow: {
          "0%": { boxShadow: "0 0 5px rgba(180, 151, 90, 0.5)" },
          "100%": { boxShadow: "0 0 20px rgba(180, 151, 90, 0.8)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
