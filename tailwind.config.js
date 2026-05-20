/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["'Syne'", "sans-serif"],
        body: ["'DM Sans'", "sans-serif"],
      },
      colors: {
        ink: "#0d0d0d",
        paper: "#f5f0e8",
        sand: "#e8e0d0",
        muted: "#a09880",
        accent: "#e85d26",
        accentHover: "#c44d1a",
        todo: "#4f8ef7",
        progress: "#f5a623",
        done: "#2ecc71",
      },
      boxShadow: {
        card: "4px 4px 0px 0px #0d0d0d",
        cardHover: "6px 6px 0px 0px #0d0d0d",
        modal: "8px 8px 0px 0px #0d0d0d",
      },
    },
  },
  plugins: [],
};