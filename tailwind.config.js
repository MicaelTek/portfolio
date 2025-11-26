/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Custom colors can be added here if needed, but we'll mostly use CSS variables
      },
      fontFamily: {
        mono: ['"Fira Code"', 'monospace'], // Example, we will load a font
        sans: ['"Inter"', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
