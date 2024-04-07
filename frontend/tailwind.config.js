/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        "dark-blue": "#252B42",
        "turquoise": "#639599",
        "light-blue": "23A6F0#",
        "mid-grey": "#B6B6B6",
        "dark-grey": "#A5A5A5",
        "dark-turqoise": "#23856D",
        "green": "#2DC071",
        "pink": "#FFE4E6",
        "red": "#F43F5E",
        'white': '#FFFFFF',
        'turquoise': '#639599',
        'light-grey': '#ECECEC',
        'light-turquoise': '#AFE4DE',
        'dark-grey': '#A5A5A5',
        'red1': '#E34850',
      },
      fontFamily: {
        poppins: ["Poppins", "sans-serif"],
      },
      boxShadow: {
        custom: "0px 3px 21px 1px rgba(36, 99, 235, 0.05)",
      },
      spacing: {
        '128': '32rem',
      },
      
      screens: {
        'xs': '320px', // Custom breakpoint for screens smaller than 640px
      },
    },
  },
  plugins: [],
};
