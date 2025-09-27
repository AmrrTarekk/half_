import flowbiteReact from "flowbite-react/plugin/tailwindcss";

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    ".flowbite-react\\class-list.json",
  ],
  theme: {
    extend: {
      colors: {
        primaryGreen: "#386B62",
        primaryGreenLight: "#4A8E82",
        primaryGreenDark: "#02352C",
        primaryWhite: "#ffffff",
        primaryYellow: "#ECBE40",
        primaryHover: "#0068ba",
        bgColor: "#F2F0EF",
        mainBlack: "#0073cf",
        subTextColor: "#929292",
      },
      fontFamily: {
        dinNextArabic: ["DINNextLTArabic", "sans-serif"],
      },
      screens: {
        "900": "900px",
        "3xl": "1728px",
      },
    },
  },
  plugins: [flowbiteReact],
  darkMode: "false",
};
