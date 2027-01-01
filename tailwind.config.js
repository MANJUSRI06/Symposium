/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        charcoal: {
          DEFAULT: "#080505", // Primary dark canvas
          surface: "#131316", // Dark surface cards
          line: "#2F3340", // Cool slate 1px border
        },
        ink: {
          light: "#F8F8F9", // Light surface cards
          line: "#E5E5E8", // Light border
          muted: "#4F4C53", // Muted text on light
        },
        brand: {
          DEFAULT: "#2D6BFF", // Electric azure blue
          hover: "#1F57E0",
          press: "#1848C4",
        },
        slate: {
          muted: "#6E7687", // Muted blue-grey accent
        },
        ash: "#A6A5AA", // Muted text on dark
      },
      fontFamily: {
        display: ["Sora", "Inter", "sans-serif"],
        sans: [
          "Inter",
          "Plus Jakarta Sans",
          "system-ui",
          "-apple-system",
          "sans-serif",
        ],
        mono: ["JetBrains Mono", "ui-monospace", "monospace"],
      },
      animation: {
        marquee: "marquee 34s linear infinite",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
    },
  },
  plugins: [],
};
