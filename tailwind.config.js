/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
       colors: {
        'zorvyn-dark': '#0a0c10',
        'zorvyn-secondary': '#0f1218',
        'zorvyn-accent': '#3b82f6',
      }
    },
  },
  plugins: [],
}
