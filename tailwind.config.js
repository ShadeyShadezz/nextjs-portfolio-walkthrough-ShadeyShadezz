/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        p3r: {
          primary: "#1D4ED8",
          secondary: "#E0F2FE",
          accent: "#22D3EE",
          text: "#0F172A",
          danger: "#DC2626",
          outline: "#CBD5E1",
          shadow: "#1E3A8A",
        },
      },
      fontFamily: {
        sans: ["Arial", "Helvetica", "sans-serif"],
      },
    },
  },
  plugins: [],
};
