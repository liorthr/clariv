/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      colors: {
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
      },
      boxShadow: {
        soft: "0 1px 2px rgba(16,24,40,.04), 0 4px 16px rgba(16,24,40,.06)",
      },
    },
  },
  plugins: [],
};
