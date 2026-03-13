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
        background: "var(--background)",
        foreground: "var(--foreground)",
        primary: {
          blue: "#2563EB",
        },
        ai: {
          cyan: "#06B6D4",
        },
        success: {
          green: "#10B981",
        },
        warning: {
          yellow: "#F59E0B",
        },
        danger: {
          red: "#EF4444",
        },
        card: {
          bg: "#FFFFFF",
        },
        text: {
          dark: "#111827",
          secondary: "#6B7280",
        }
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-space-grotesk)", "system-ui", "sans-serif"],
        body: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
