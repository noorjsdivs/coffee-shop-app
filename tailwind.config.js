/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: "#C67C4E",
        secondary: "#EDD6C8",
        dark: "#313131",
        light: "#E3E3E3",
        background: "#F9F2ED",
      },
      fontFamily: {
        sora: ["Sora", "sans-serif"],
      },
      spacing: {},
    },
  },
  plugins: [],
}
