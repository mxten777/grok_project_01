/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        'pretendard': ['Pretendard', 'sans-serif'],
        'inter': ['Inter', 'sans-serif'],
      },
      colors: {
        'baikal-blue': '#00BFFF',
        'neon': '#00FF00',
      },
    },
  },
  plugins: [],
}

