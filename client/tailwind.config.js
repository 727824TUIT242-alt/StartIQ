/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50:  "#eef2ff",
          100: "#e0e7ff",
          300: "#a5b4fc",
          400: "#818cf8",
          500: "#6366f1",
          600: "#4f46e5",
          700: "#4338ca",
          900: "#1e1b4b",
        },
        violet: {
          400: "#a78bfa",
          500: "#8b5cf6",
          600: "#7c3aed",
        },
        surface: {
          900: "#0a0a0f",
          800: "#0f0f1a",
          700: "#13131f",
          600: "#1a1a2e",
          500: "#1e1e35",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "hero-glow":       "radial-gradient(ellipse 80% 50% at 50% -20%, rgba(99,102,241,0.25), transparent)",
        "card-shine":      "linear-gradient(135deg, rgba(255,255,255,0.05) 0%, transparent 60%)",
      },
      animation: {
        "fade-in":    "fadeIn 0.5s ease-out forwards",
        "slide-up":   "slideUp 0.5s ease-out forwards",
        "slide-down": "slideDown 0.4s ease-out forwards",
        "scale-in":   "scaleIn 0.4s ease-out forwards",
        "glow-pulse": "glowPulse 3s ease-in-out infinite",
        "spin-slow":  "spin 3s linear infinite",
        "float":      "float 6s ease-in-out infinite",
        "shimmer":    "shimmer 2s linear infinite",
        "orbit":      "orbit 8s linear infinite",
      },
      keyframes: {
        fadeIn:    { from: { opacity: "0" },                                          to: { opacity: "1" } },
        slideUp:   { from: { opacity: "0", transform: "translateY(24px)" },           to: { opacity: "1", transform: "translateY(0)" } },
        slideDown: { from: { opacity: "0", transform: "translateY(-16px)" },          to: { opacity: "1", transform: "translateY(0)" } },
        scaleIn:   { from: { opacity: "0", transform: "scale(0.95)" },                to: { opacity: "1", transform: "scale(1)" } },
        glowPulse: { "0%,100%": { opacity: "0.4" },                                   "50%": { opacity: "0.8" } },
        float:     { "0%,100%": { transform: "translateY(0px)" },                     "50%": { transform: "translateY(-12px)" } },
        shimmer:   { from: { backgroundPosition: "-200% center" },                   to: { backgroundPosition: "200% center" } },
        orbit:     { from: { transform: "rotate(0deg) translateX(60px) rotate(0deg)" }, to: { transform: "rotate(360deg) translateX(60px) rotate(-360deg)" } },
      },
      boxShadow: {
        "glow-sm":  "0 0 20px rgba(99,102,241,0.15)",
        "glow-md":  "0 0 40px rgba(99,102,241,0.2)",
        "glow-lg":  "0 0 80px rgba(99,102,241,0.25)",
        "glow-violet": "0 0 40px rgba(139,92,246,0.2)",
        "glass":    "0 8px 32px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.05)",
        "glass-lg": "0 16px 64px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.06)",
        "card-hover": "0 20px 60px rgba(0,0,0,0.5), 0 0 40px rgba(99,102,241,0.1)",
      },
      backdropBlur: {
        xs: "2px",
      },
      transitionTimingFunction: {
        spring: "cubic-bezier(0.175, 0.885, 0.32, 1.275)",
      },
    },
  },
  plugins: [],
};
