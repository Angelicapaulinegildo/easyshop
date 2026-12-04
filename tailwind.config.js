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
          dark: '#2E4632',
          hover: '#3B5A40',
          green: '#5CB85C',
          bg: '#F3F5F4',
          text: '#2C3E50',
          muted: '#7F8C8D',
          danger: '#D32F2F',
          success: '#388E3C',
          purple: '#7B1FA2',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}