/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#1A1A1A',
        background: '#FFFFFF',
        'surface': '#F7F7F7',
        accent: '#D42027',
        'accent-dark': '#B01A1F',
        'accent-light': '#FEF2F2',
        dark: '#111111',
        'gray-warm': '#2A2A2A',
        'gray-light': '#E8E8E8',
      },
      fontFamily: {
        heading: ['Poppins', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
