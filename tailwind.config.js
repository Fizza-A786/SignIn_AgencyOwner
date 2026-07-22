/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          green: '#3C995B',
          lightGreen: '#74c092',
          darkGreen: '#15803d',
          bg: '#eef1f6',
          darkText: '#484848',
          inputBorder: 'rgba(95, 150, 126, 0.62)',
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Roboto', 'sans-serif'],
        roboto: ['Roboto', 'sans-serif'],
      },
      backgroundImage: {
        'submit-gradient': "radial-gradient(59.41% 515.38% at 40.59% 15.83%, rgba(175, 217, 177, 0.89) 0%, rgba(60, 153, 91, 0.89) 100%)",
      }
    },
  },
  plugins: [],
}
