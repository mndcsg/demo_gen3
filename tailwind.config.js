/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#f8f5f1",
          100: "#eee3d7",
          200: "#dcc7ae",
          300: "#c9ab86",
          400: "#b48e67",
          500: "#9b724d",
          600: "#805937",
          700: "#64452b",
          800: "#4a3220",
          900: "#322113",
        },
      },
      fontFamily: {
        sans: ["Gotham", "Montserrat", "Arial", "sans-serif"],
        serif: ["Gotham", "Montserrat", "Arial", "sans-serif"],
      },
      maxWidth: {
        site: "1120px",
      },
    },
  },
  plugins: [],
};
