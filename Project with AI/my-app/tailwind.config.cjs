/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}'
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f5f7ff',
          100: '#eef2ff',
          500: '#6c5ce7'
        }
      },
      boxShadow: {
        soft: '0 6px 18px rgba(18,24,40,0.08)'
      },
      transitionDuration: {
        DEFAULT: '300'
      }
    }
  },
  plugins: []
}
