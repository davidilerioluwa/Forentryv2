/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    colors: {
      white: '#ffffff',
      black: '#000000',
      transparent: 'transparent',
      current: 'currentColor',
      dblue: '#6CB4EE',
      lblue: '#87D3F8',
      yellow: '#ffc000',
      dgray: '#808080',
      mgray: '#b2b2b2',
      lgray: '#e5e5e5',
    },
    extend: {},
  },
  plugins: [],
};
