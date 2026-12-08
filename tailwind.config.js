/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#f6f5f0',
        ink: '#20251f',
        muted: '#72766e',
        forest: '#3c5844',
        line: '#e4e3dc',
      },
      fontFamily: {
        sans: ['DM Sans', 'Arial', 'sans-serif'],
        serif: ['Playfair Display', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
}
