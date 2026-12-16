/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        royal: {
          DEFAULT: '#163063',
          deep: '#0B1A3A',
          light: '#244A8E',
        },
        gold: {
          DEFAULT: '#C89B3C',
          light: '#F0D78C',
          dark: '#8C671E',
          pale: '#FAF1D6',
        },
        crimson: {
          DEFAULT: '#9E1B2B',
          deep: '#6D0F1B',
        },
        parchment: '#FCF8EE',
      },
      fontFamily: {
        script: ['"Great Vibes"', '"Pinyon Script"', 'cursive'],
        display: ['"Cinzel"', 'serif'],
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Montserrat"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
