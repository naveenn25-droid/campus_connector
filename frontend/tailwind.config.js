/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        campus: {
          blue: "#0B1B3B",
          orange: "#F59E0B"
        }
      }
    },
  },
  plugins: [],
}

