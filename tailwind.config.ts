import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        navy: "#0B1020",
        primary: "#2563EB",
        purple: "#7C3AED",
        cyan: "#06B6D4",
        light: "#F8FAFC"
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        heading: ["Sora", "Inter", "ui-sans-serif", "system-ui", "sans-serif"]
      },
      boxShadow: {
        glow: "0 24px 80px rgba(37, 99, 235, 0.24)",
        card: "0 18px 70px rgba(11, 16, 32, 0.10)"
      },
      backgroundImage: {
        "brand-gradient": "linear-gradient(135deg, #2563EB 0%, #7C3AED 55%, #06B6D4 100%)",
        "dark-premium": "linear-gradient(135deg, #0B1020 0%, #10183A 48%, #0B1020 100%)"
      }
    }
  },
  plugins: []
};

export default config;
