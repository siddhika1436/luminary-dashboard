import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "monospace"],
      },
      colors: {
        // Tighter, more considered palette — not a rainbow
        bg: "#0a0a0a",
        "bg-raised": "#111111",
        "bg-overlay": "#161616",
        "bg-subtle": "#1c1c1c",
        line: "#222222",
        "line-strong": "#2e2e2e",
        // Text — 4 steps, used with discipline
        "ink-1": "#ebebeb",
        "ink-2": "#a0a0a0",
        "ink-3": "#555555",
        "ink-4": "#333333",
        // One primary accent + one warm accent — that's it
        blue: "#5b8ef0",
        "blue-dim": "#1a2744",
        amber: "#e8a045",
        "amber-dim": "#2a1f0a",
        // Semantic states only
        green: "#4db881",
        red: "#e05c5c",
      },
      fontSize: {
        "2xs": ["0.65rem", { lineHeight: "1rem" }],
      },
      borderRadius: {
        DEFAULT: "8px",
        sm: "6px",
        lg: "12px",
        xl: "16px",
      },
      boxShadow: {
        // Subtle inset for card depth — not glow
        card: "0 0 0 1px rgba(255,255,255,0.04) inset",
        "card-hover": "0 0 0 1px rgba(91,142,240,0.2) inset, 0 4px 24px rgba(0,0,0,0.4)",
        "blue-glow": "0 0 0 1px rgba(91,142,240,0.15), 0 8px 32px rgba(91,142,240,0.08)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        "soft-pulse": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.4" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.4s ease forwards",
        shimmer: "shimmer 1.8s linear infinite",
        "soft-pulse": "soft-pulse 2.5s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
