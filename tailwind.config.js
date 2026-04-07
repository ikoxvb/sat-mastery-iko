/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0f172a",
        mist: "#f8fafc",
        brand: {
          50: "#eef7ff",
          100: "#d9ecff",
          200: "#bcdcff",
          300: "#90c5ff",
          400: "#5ca3ff",
          500: "#347dff",
          600: "#1d61f2",
          700: "#184ddd",
          800: "#1b41b3",
          900: "#1d398c"
        },
        coral: "#ff7a59",
        mint: "#14b8a6",
        gold: "#f5b700"
      },
      boxShadow: {
        soft: "0 24px 80px rgba(15, 23, 42, 0.12)"
      },
      fontFamily: {
        display: ["\"Plus Jakarta Sans\"", "sans-serif"],
        body: ["\"Instrument Sans\"", "sans-serif"]
      },
      backgroundImage: {
        mesh: "radial-gradient(circle at top left, rgba(52,125,255,0.18), transparent 35%), radial-gradient(circle at 80% 20%, rgba(20,184,166,0.18), transparent 25%), linear-gradient(135deg, #f8fafc 0%, #eff6ff 100%)"
      }
    },
  },
  plugins: [],
};
