/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#D4820A',
        'primary-light': '#F5A623',
        'primary-dark': '#B8690A',
        sidebar: '#FFFFFF',
        'bg-main': '#F0EBE1',
      },
      fontFamily: {
        display: ['Cinzel', 'serif'],
        body: ['Lato', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
