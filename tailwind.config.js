/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eef6ff',
          100: '#d9eaff',
          200: '#bcd9ff',
          300: '#90c0ff',
          400: '#5a9eff',
          500: '#2f7dff',
          600: '#1b60e6',
          700: '#164bb3',
          800: '#143f8f',
          900: '#143875'
        }
      }
    }
  },
  plugins: []
};
