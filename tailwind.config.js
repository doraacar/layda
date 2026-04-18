/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['Playfair Display', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        stone: {
          50: '#FAFAF9',
          100: '#F5F3EF',
          200: '#EAE6E0',
          300: '#D4CFC6',
          400: '#B8B0A4',
          500: '#9A9087',
          600: '#7C7269',
          700: '#5E5550',
          800: '#403C38',
          900: '#2C2926',
          950: '#1A1816',
        },
        gold: {
          100: '#F5EDD8',
          200: '#E8D5A8',
          300: '#D4B878',
          400: '#C9A96E',
          500: '#B8924A',
          600: '#9A7838',
        },
        marble: {
          white: '#F8F6F2',
          light: '#EEEBE4',
          mid: '#DDD9D0',
          dark: '#B5B0A6',
        },
      },
      letterSpacing: {
        widest: '0.25em',
        'ultra-wide': '0.35em',
      },
      backgroundImage: {
        'marble-gradient': 'linear-gradient(135deg, #F8F6F2 0%, #EEEBE4 50%, #DDD9D0 100%)',
      },
    },
  },
  plugins: [],
};
