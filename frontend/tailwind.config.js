/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        // Deep indigo - primary brand color (the "control tower")
        primary: {
          50: "#eef1fd",
          100: "#dbe1fb",
          200: "#b6c3f6",
          300: "#8a9def",
          400: "#5f72e4",
          500: "#3d4fd6",
          600: "#2c3bb8",
          700: "#252f92",
          800: "#1f2872",
          900: "#161c4f",
        },
        // Amber - signal/accent color (used sparingly for status + highlights)
        signal: {
          50: "#fef9ec",
          100: "#fdf0c8",
          200: "#fadd8a",
          300: "#f7c34c",
          400: "#f3ab20",
          500: "#e2900f",
          600: "#c2710b",
          700: "#9c530d",
        },
        ink: {
          900: "#0d1128",
          800: "#151a3a",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ["Space Grotesk", "Inter", "system-ui", "sans-serif"],
      },
      keyframes: {
        fadeInUp: {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        scaleIn: {
          "0%": { opacity: "0", transform: "scale(0.96)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
        drift: {
          "0%, 100%": { transform: "translate(0, 0) scale(1)" },
          "50%": { transform: "translate(20px, -15px) scale(1.05)" },
        },
      },
      animation: {
        "fade-in-up": "fadeInUp 0.45s ease-out both",
        "fade-in": "fadeIn 0.3s ease-out both",
        "scale-in": "scaleIn 0.2s ease-out both",
        drift: "drift 9s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
