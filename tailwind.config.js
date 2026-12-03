/** @type {import('tailwindcss').Config} */
// Style « plateforme de cours en ligne » : blanc, texte quasi noir, violet Clariv pour l'action.
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      colors: {
        ink: { DEFAULT: "#1c1d1f", soft: "#2d2f31", muted: "#6a6f73" },
        line: { DEFAULT: "#d1d7dc", soft: "#e4e8eb" },
        mist: { DEFAULT: "#f7f9fa", 2: "#eef1f3" },
        // violet dérivé du logo Clariv
        brand: {
          50: "#f3f0ff",
          100: "#e6e0ff",
          200: "#cfc3ff",
          300: "#ac99ff",
          400: "#8a6df5",
          500: "#6d4fe3",
          600: "#5a3dd0",
          700: "#4a2fb3",
          800: "#3b2590",
          900: "#2a1a68",
        },
        gold: { 100: "#fcf3e2", 500: "#b4690e", 600: "#8f520a" },
        success: { 50: "#e6f4ee", 600: "#1e7e4f", 700: "#17663f" },
      },
      boxShadow: {
        card: "0 2px 4px rgba(0,0,0,.08), 0 4px 12px rgba(0,0,0,.08)",
        pop: "0 2px 4px rgba(0,0,0,.08), 0 8px 24px rgba(0,0,0,.14)",
      },
      maxWidth: { page: "1340px" },
    },
  },
  plugins: [],
};
