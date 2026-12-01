/** @type {import('tailwindcss').Config} */
// Monde visuel « la lampe de bureau du soir » — voir DESIGN.md
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Geist", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["Fraunces", "ui-serif", "Georgia", "serif"],
      },
      colors: {
        // encre : la nuit autour de la lampe (test /form, barre latérale)
        ink: {
          950: "#0e0b26",
          900: "#16123a",
          800: "#211b52",
          700: "#2e2669",
          600: "#3f3592",
          400: "#8e86c9",
          300: "#b6b0e0",
          200: "#d8d4f1",
        },
        // papier : le cahier sous la lampe (plateforme)
        paper: {
          DEFAULT: "#faf7f2",
          50: "#fdfcf9",
          100: "#f4efe6",
          200: "#e9e2d5",
          300: "#d9cfbd",
        },
        // lampe : la lumière qui montre où vous en êtes
        lamp: {
          100: "#fdf0d2",
          200: "#fbe0a2",
          300: "#f8cc6a",
          400: "#f4b740",
          500: "#e39b17",
          700: "#8a5a00",
          800: "#6b4500",
        },
        // violet du logo
        brand: {
          50: "#f4f3fb",
          100: "#e8e5f7",
          200: "#d2cdef",
          300: "#b0a7e2",
          400: "#8a7dd1",
          500: "#6a5bc0",
          600: "#5244a8",
          700: "#3f3392",
          800: "#372b87",
          900: "#251d5c",
        },
        text: {
          DEFAULT: "#1d1a2e",
          muted: "#5b5570",
          faint: "#7c7690",
        },
      },
      boxShadow: {
        soft: "0 1px 2px rgba(29,26,46,.05), 0 6px 20px -8px rgba(29,26,46,.12)",
        lift: "0 2px 4px rgba(29,26,46,.06), 0 18px 40px -16px rgba(29,26,46,.22)",
      },
      transitionTimingFunction: {
        "out-expo": "cubic-bezier(0.16, 1, 0.3, 1)",
      },
    },
  },
  plugins: [],
};
