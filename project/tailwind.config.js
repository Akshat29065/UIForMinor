/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        poppins: ['Poppins', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
      },
      colors: {
        accent: '#8A2BE2',
        'dark-base': '#0f0f14',
        'dark-elevated': '#1a1a24',
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
};
