/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#1B140F",
          900: "#241A13",
          800: "#332419",
          700: "#4A3421",
        },
        gold: {
          50: "#FBF6E9",
          100: "#F3E6C0",
          300: "#DDBB6C",
          500: "#C4993D",
          600: "#A87C2A",
          700: "#8A6521",
        },
        cream: {
          50: "#FDFBF7",
          100: "#FAF6EE",
          200: "#F3ECDE",
        },
        moss: {
          600: "#3F5A44",
          700: "#324836",
          800: "#28392B",
        },
      },
      fontFamily: {
        display: ["'Fraunces'", "Georgia", "serif"],
        sans: ["'Inter'", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 8px 30px -12px rgba(36, 26, 19, 0.25)",
        soft: "0 2px 12px rgba(36, 26, 19, 0.08)",
      },
    },
  },
  plugins: [],
};
