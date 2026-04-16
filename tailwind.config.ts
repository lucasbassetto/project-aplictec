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
        primary: {
          DEFAULT: "#4DB843",
          hover: "#3DA033",
          light: "#E8F5E6",
        },
        navy: {
          DEFAULT: "#1E3A5F",
          light: "#2B5278",
        },
        accent: "#1565C0",
        surface: {
          light: "#F5F7FA",
          white: "#FFFFFF",
        },
        text: {
          DEFAULT: "#4A4A4A",
          light: "#C5D8EC",
          muted: "#A0AEC0",
        },
        border: "#E2E8F0",
      },
      fontFamily: {
        montserrat: ["var(--font-montserrat)", "sans-serif"],
      },
      fontSize: {
        display: ["52px", { lineHeight: "1.1", letterSpacing: "-0.02em" }],
        "display-mobile": ["32px", { lineHeight: "1.15", letterSpacing: "-0.01em" }],
        h1: ["36px", { lineHeight: "1.2", letterSpacing: "-0.01em" }],
        h2: ["28px", { lineHeight: "1.3" }],
        h3: ["22px", { lineHeight: "1.4" }],
        "body-lg": ["18px", { lineHeight: "1.6" }],
        body: ["15px", { lineHeight: "1.7" }],
        caption: ["11px", { lineHeight: "1.5", letterSpacing: "0.15em" }],
        small: ["13px", { lineHeight: "1.5" }],
      },
      spacing: {
        18: "4.5rem",
        22: "5.5rem",
        30: "7.5rem",
        34: "8.5rem",
      },
      borderRadius: {
        sm: "6px",
        md: "8px",
        lg: "12px",
        xl: "16px",
      },
      boxShadow: {
        sm: "0 1px 3px rgba(0,0,0,0.08)",
        md: "0 4px 12px rgba(0,0,0,0.10)",
        lg: "0 8px 24px rgba(0,0,0,0.12)",
        float: "0 4px 16px rgba(77,184,67,0.3)",
        "whatsapp": "0 4px 16px rgba(37,211,102,0.3)",
      },
      maxWidth: {
        container: "1200px",
      },
    },
  },
  plugins: [],
};
export default config;
