/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    screens: {
      'sm': '640px',
      // => @media (min-width: 640px) { ... }

      'md': '768px',
      // => @media (min-width: 768px) { ... }

      'lg': '1024px',
      // => @media (min-width: 1024px) { ... }

      'xl': '1280px',
      // => @media (min-width: 1280px) { ... }

      '2xl': '1536px',
      // => @media (min-width: 1536px) { ... }
    },
    colors: {
      white: '#ffffff',
      black: '#000000',
      transparent: 'transparent',
      current: 'currentColor',
      dblue: '#2291eb',
      lblue: '#87D3F8',
      // vdblue:"#081c2d",
      vdblue:"#063a67",
      vvdblue:'#060c22',
      vlblue:"#87d2f825",
      vvlblue:"#f6fcff",
      yellow: '#ffc000',
      lyellow:"rgba(255, 255, 0, 0.088)",
      red:"red",
      lred:"rgba(255, 0, 0, 0.071)",
      dgray: '#808080',
      mgray: '#b2b2b2',
      lgray: '#e5e5e5',
      green:"green",
      lgreen:"rgba(0, 128, 0, 0.072)",
    },
    extend: {},
  },
  plugins: [],
};
