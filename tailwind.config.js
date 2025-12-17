/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#0B1F3A", // deep blue
          light: "#1E3A5F",
          dark: "#050E1B",
        },
        accent: "#00B4D8",
      },
    },
  },
  plugins: [],
};
