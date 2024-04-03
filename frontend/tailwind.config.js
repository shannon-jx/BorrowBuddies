/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'dark-blue': '#252B42',
        'white': '#FFFFFF',
        'turquoise': '#639599',
        'light-grey': '#ECECEC',
        'dark-grey': '#A5A5A5',
        'light-turquoise': '#AFE4DE',
        'green': '#1B4B66',
      },
      fontFamily: {
        'poppins': ['Poppins', 'sans-serif'], 
      },

      spacing: {
        '128': '32rem',
        '1/11': 'calc((100vh - 100px) / 11)',
        '213': '213px',
        '100': '27rem',
        '112': '28rem'
      },

      screens: {
        'xs': '320px',
      },
    },
  },
  plugins: [],
}

