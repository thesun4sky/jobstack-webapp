import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // JobStack Brand Colors
        background: "var(--background)",
        foreground: "var(--foreground)",
        // Primary — Deep Navy
        primary: {
          DEFAULT: "#1A1A2E",
          50: "#f0f0f7",
          100: "#e1e1ee",
          200: "#c3c3dd",
          300: "#9494c2",
          400: "#6b6ba6",
          500: "#4d4d8a",
          600: "#3d3d6e",
          700: "#2e2e55",
          800: "#1A1A2E",
          900: "#0d0d17",
        },
        // Warm Navy
        navy: {
          DEFAULT: "#16213E",
          light: "#1a2d5a",
        },
        // Accent — Warm Gold
        accent: {
          DEFAULT: "#F59E0B",
          light: "#FCD34D",
          dark: "#D97706",
        },
        // Surfaces
        surface: {
          DEFAULT: "#FAFAF8",
          dark: "#F5F5F3",
          card: "#FFFFFF",
        },
        // Text
        ink: {
          DEFAULT: "#0F0F0F",
          secondary: "#4B4B4B",
          muted: "#9CA3AF",
        },
        // Status
        success: "#10B981",
        warning: "#F59E0B",
        error: "#EF4444",
        info: "#3B82F6",
      },
      fontFamily: {
        sans: [
          "Pretendard",
          "Inter",
          "-apple-system",
          "BlinkMacSystemFont",
          "sans-serif",
        ],
        mono: ["JetBrains Mono", "Fira Code", "monospace"],
      },
      animation: {
        "fade-up": "fadeUp 0.5s ease-out",
        "fade-in": "fadeIn 0.3s ease-out",
        "slide-in-right": "slideInRight 0.3s ease-out",
        typing: "typing 1.5s steps(40) forwards",
        blink: "blink 0.75s step-end infinite",
        "gradient-shift": "gradientShift 8s ease infinite",
        shimmer: "shimmer 2s linear infinite",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideInRight: {
          "0%": { opacity: "0", transform: "translateX(20px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        blink: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0" },
        },
        gradientShift: {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      boxShadow: {
        card: "0 2px 12px 0 rgba(26, 26, 46, 0.08)",
        "card-hover":
          "0 8px 30px 0 rgba(26, 26, 46, 0.15), 0 2px 8px 0 rgba(26, 26, 46, 0.08)",
        glow: "0 0 20px rgba(245, 158, 11, 0.3)",
      },
      borderRadius: {
        DEFAULT: "0.5rem",
        lg: "0.75rem",
        xl: "1rem",
        "2xl": "1.5rem",
      },
    },
  },
  plugins: [],
};

export default config;
