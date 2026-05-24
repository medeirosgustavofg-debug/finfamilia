/**
 * Tailwind CSS extended configuration for FinFamília.
 *
 * NOTE: This project uses Tailwind v4 (CSS-first) via @tailwindcss/postcss.
 * The primary design tokens live in src/app/globals.css as CSS custom properties.
 * This file extends the theme for any Tailwind utility classes generated at
 * build time and documents the design-system colour palette.
 */

const config = {
  darkMode: "class" as const,
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        /* ── Finance purple palette (based on #7C3AED) ── */
        "finance-purple": {
          50: "#F5F3FF",
          100: "#EDE9FE",
          200: "#DDD6FE",
          300: "#C4B5FD",
          400: "#A78BFA",
          500: "#8B5CF6",
          600: "#7C3AED",
          700: "#6D28D9",
          800: "#5B21B6",
          900: "#4C1D95",
          950: "#2E1065",
        },
        /* ── Finance background palette ── */
        "finance-bg": {
          primary: "#F8F9FC",
          secondary: "#FFFFFF",
          tertiary: "#F1F3F8",
          "dark-primary": "#020617",
          "dark-secondary": "#0F172A",
          "dark-tertiary": "#1E293B",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      animation: {
        "fade-in": "fadeIn 0.4s ease both",
        "slide-up": "slideUp 0.5s ease both",
        "slide-in-right": "slideInRight 0.4s ease both",
        "scale-in": "scaleIn 0.3s ease both",
        "count-up": "countUp 0.6s ease both",
        shimmer: "shimmer 1.5s infinite",
      },
      keyframes: {
        fadeIn: {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        slideUp: {
          from: { opacity: "0", transform: "translateY(20px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        slideInRight: {
          from: { opacity: "0", transform: "translateX(20px)" },
          to: { opacity: "1", transform: "translateX(0)" },
        },
        scaleIn: {
          from: { opacity: "0", transform: "scale(0.95)" },
          to: { opacity: "1", transform: "scale(1)" },
        },
        countUp: {
          from: { opacity: "0", transform: "translateY(8px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% center" },
          "100%": { backgroundPosition: "200% center" },
        },
      },
      backgroundImage: {
        "gradient-finance":
          "linear-gradient(135deg, #7C3AED 0%, #6D28D9 50%, #5B21B6 100%)",
        "gradient-finance-soft": "linear-gradient(to right, #7C3AED, #A78BFA)",
        "gradient-branding":
          "linear-gradient(to bottom right, #4C1D95, #6B21A8, #312E81)",
      },
      boxShadow: {
        "finance-sm": "0 2px 8px rgba(124, 58, 237, 0.15)",
        finance: "0 4px 15px rgba(124, 58, 237, 0.35)",
        "finance-lg": "0 8px 30px rgba(124, 58, 237, 0.45)",
      },
      borderRadius: {
        "2xl": "1rem",
        "3xl": "1.5rem",
      },
    },
  },
  /* Safelist: classes used dynamically (e.g. injected via JS strings or
     conditionals) that Tailwind's content scanner might miss. */
  safelist: [
    "animate-fade-in",
    "animate-slide-up",
    "animate-slide-in-right",
    "animate-scale-in",
    "animate-count-up",
    "animate-shimmer",
    "animation-delay-100",
    "animation-delay-200",
    "animation-delay-300",
    "animation-delay-400",
    "animation-delay-500",
    "glass",
    "glass-light",
    "gradient-text",
    "gradient-text-gold",
    "shimmer",
  ],
  plugins: [],
};

export default config;
