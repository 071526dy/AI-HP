/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./js/**/*.js"
  ],
  theme: {
    extend: {
      colors: {
        'brand-bg-start': '#E8EEF1',
        'brand-bg-end': '#F9E8E6',
        'brand-text': '#333333',
        'brand-heading': '#444444',
        'brand-red': '#FF6A5A',
        'brand-beige': '#FDFBF7',
      },
      fontFamily: {
        sans: ['"Noto Sans JP"', 'sans-serif'],
        inter: ['"Inter"', 'sans-serif'],
      },
      borderRadius: {
        '4xl': '2rem',
      }
    }
  },
  plugins: [],
}
