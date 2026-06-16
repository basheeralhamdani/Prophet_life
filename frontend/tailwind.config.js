/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['\"Cairo\"', 'sans-serif'],
        body: ['\"Cairo\"', 'sans-serif']
      },
      colors: {
        sand: '#f4e9d7',
        oasis: '#0b6b61',
        dusk: '#0f1c2e',
        gold: '#c89b3c'
      },
      boxShadow: {
        glow: '0 10px 50px rgba(12, 77, 69, 0.25)'
      }
    }
  },
  plugins: []
};
