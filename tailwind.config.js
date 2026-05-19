/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],

  theme: {
    extend: {
      colors: {
        accent: "#e05c2a",
        "accent-light": "#ff7a47",
        bg: "#0a0a0b",
        "bg-2": "#111114",
        "text-primary": "#f0ede8",
        "text-secondary": "#a1a1aa",
      },
    },
  },

  plugins: [],
}