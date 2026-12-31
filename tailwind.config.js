/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#030712",
          deep: "#060D1F",
          line: "rgba(148, 163, 184, 0.12)",
        },
      },
      fontFamily: {
        display: ["Orbitron", "sans-serif"],
        sans: ["Inter", "sans-serif"],
      },
      backgroundImage: {
        "brand-gradient":
          "linear-gradient(135deg, #38BDF8 0%, #2563EB 50%, #4F46E5 100%)",
      },
      boxShadow: {
        glow: "0 0 24px -4px rgba(56, 189, 248, 0.45)",
        "glow-lg": "0 0 60px -12px rgba(37, 99, 235, 0.55)",
        glass: "inset 0 1px 0 0 rgba(255, 255, 255, 0.08)",
      },
      animation: {
        marquee: "marquee 48s linear infinite",
        "pulse-glow": "pulseGlow 6s ease-in-out infinite",
        "spin-slow": "spin 14s linear infinite",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        pulseGlow: {
          "0%, 100%": {
            opacity: "0.45",
            transform: "translate3d(0,0,0) scale(1)",
          },
          "50%": {
            opacity: "0.8",
            transform: "translate3d(0,-3%,0) scale(1.08)",
          },
        },
      },
    },
  },
  plugins: [],
};
