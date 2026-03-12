/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#00E676',
        secondary: '#00B0FF',
        background: '#0B0F1A',
        card: 'rgba(22, 27, 40, 0.7)'
      },
      backgroundImage: {
        'glass-gradient': 'linear-gradient(145deg, rgba(22, 27, 40, 0.6), rgba(11, 15, 26, 0.9))'
      }
    },
  },
  plugins: [],
}
