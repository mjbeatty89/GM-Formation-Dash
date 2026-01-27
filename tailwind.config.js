/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "primary": "#135bec",
        "background-light": "#f6f6f8",
        "background-dark": "#101622", // Deep charcoal/black
        "surface-dark": "#1e2433", // Slightly lighter for cards
        "surface-highlight": "#2a3449", // Hover/Active states
        "accent-teal": "#14b8a6",
        "accent-cyan": "#06b6d4",
        "accent-danger": "#ef4444",
        "accent-warning": "#f59e0b",
      },
      fontFamily: {
        "display": ["Space Grotesk", "sans-serif"],
        "sans": ["Space Grotesk", "sans-serif"]
      },
      borderRadius: {
        "DEFAULT": "0.375rem", // rounded-md (~6px)
        "lg": "0.5rem",
        "xl": "0.75rem",
        "full": "9999px"
      },
    },
  },
  plugins: [],
}
