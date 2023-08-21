/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    screens: {
      xxs: "300px",
      xs: "400px",
      // => @media (min-width: 500px) {...}

      sm: "640px",
      // => @media (min-width: 640px) { ... }

      md: "850px",
      // => @media (min-width: 768px) { ... }

      lg: "1024px",
      // => @media (min-width: 1024px) { ... }

      xl: "1280px",
      // => @media (min-width: 1280px) { ... }

      "2xl": "1536px",
      // => @media (min-width: 1536px) { ... }
    },
    colors: {
      white: "#ffffff",
      black: "#000000",
      transparent: "transparent",
      current: "currentColor",
      dblue: "#4164cc",
      lblue: "#87D3F8",
      // vdblue:"#081c2d",
      vdblue: "#063a67",
      vvdblue: "#060c22",
      vlblue: "#ddeaf2",
      vvlblue: "#dfe8ee",
      yellow: "#ffc000",
      lyellow: "rgba(255, 255, 0, 0.088)",
      vlyellow: "#fef2d9",
      dyellow: "#f9ab00",
      red: "red",
      vlred: "#f9e0df",
      lred: "rgba(255, 0, 0, 0.071)",
      dred: "#d93025",
      dgray: "#808080",
      mgray: "#b2b2b2",
      lgray: "rgb(227, 234, 238)",
      green: "green",
      lgreen: "rgba(0, 128, 0, 0.072)",
    },
    extend: {},
  },
  plugins: [],
};
