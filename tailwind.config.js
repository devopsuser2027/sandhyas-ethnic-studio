/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        maroon: { 50: '#fdf2f4', 100: '#fce7eb', 200: '#f9d0d9', 300: '#f4a9b8', 400: '#ec7a92', 500: '#df4d6e', 600: '#cc2a54', 700: '#ab1d42', 800: '#8f1b3a', 900: '#6B0F1A', 950: '#4a0a12' },
        gold: { 50: '#fdf9ed', 100: '#faf0cd', 200: '#f5dea0', 300: '#edc56b', 400: '#e6b042', 500: '#D4AF37', 600: '#c49a2c', 700: '#a37a24', 800: '#856122', 900: '#6e4f20' },
        cream: '#FDF8F0',
      },
      fontFamily: { playfair: ['"Playfair Display"', 'serif'], poppins: ['Poppins', 'sans-serif'] },
    },
  },
  plugins: [],
}