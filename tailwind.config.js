/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        obsidian: "#0B0B0C",
        champagne: "#D4AF37",
        platinum: "#E5E5EA",
        "platinum-muted": "#A1A1AA",
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', "Georgia", "serif"],
        sans: ['"DM Sans"', "system-ui", "sans-serif"],
      },
      letterSpacing: {
        aura: "0.45em",
        editorial: "0.12em",
      },
      backdropBlur: {
        glass: "20px",
      },
    },
  },
  plugins: [],
};
