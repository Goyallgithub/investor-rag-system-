import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        background: "#0a0a0a",
        surface: "rgba(255,255,255,0.04)",
        border: "rgba(255,255,255,0.08)",
        "border-hover": "rgba(255,255,255,0.16)",
        accent: "#e8ff47",
        "text-primary": "#f0f0f0",
        "text-secondary": "#888888",
        "text-muted": "#444444"
      },
      borderRadius: {
        card: "12px",
        button: "8px",
        input: "6px"
      },
      keyframes: {
        pulseDot: {
          "0%, 100%": { opacity: "0.45" },
          "50%": { opacity: "1" }
        }
      },
      animation: {
        "pulse-dot": "pulseDot 1.2s ease-in-out infinite"
      }
    }
  },
  plugins: []
};

export default config;
