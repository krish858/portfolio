/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        Raleway: ["Raleway", "sans-serif"],
      },
      colors: {
        ink: {
          DEFAULT: "#050505",
          elevated: "#0c0c0d",
          surface: "#211f23",
          card: "#131313",
        },
        violet: {
          soft: "#c69aff",
          DEFAULT: "#9f53ff",
          deep: "#6104d6",
          link: "#b292ff",
        },
      },
      borderRadius: {
        card: "1.5rem",
        xp: "2.5rem",
      },
      transitionTimingFunction: {
        out: "cubic-bezier(0.16, 1, 0.3, 1)",
      },
      boxShadow: {
        pill: "0 12px 40px rgba(0,0,0,0.35)",
        card: "0 18px 40px rgba(0,0,0,0.35)",
      },
    },
  },
  plugins: [],
}
