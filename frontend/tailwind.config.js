/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,jsx}',
    './src/components/**/*.{js,jsx}',
    './src/app/**/*.{js,jsx}',
    './src/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        velvet: {
          50: '#fdf4fc',
          100: '#fae8f8',
          200: '#f5d1f2',
          300: '#ecace5',
          400: '#de7cd2',
          500: '#9d2d97',
          600: '#7c1f77',
          700: '#581c5a',
          800: '#4a154b',
          900: '#380f39',
          950: '#230524',
        },
        gold: {
          100: '#fbf4db',
          200: '#f6e5a8',
          300: '#f0d26e',
          400: '#ebbf3d',
          500: '#d4af37',
          600: '#b39023',
          700: '#8c6d17',
        },
      },
    },
  },
  plugins: [],
}
