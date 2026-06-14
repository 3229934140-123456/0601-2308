/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
    },
    extend: {
      colors: {
        primary: {
          50: '#f0f9f4',
          100: '#d9f0e3',
          200: '#b5e1cb',
          300: '#85ccab',
          400: '#58b087',
          500: '#379267',
          600: '#2d8a4e',
          700: '#27703f',
          800: '#235935',
          900: '#1f4a2d',
        },
        secondary: {
          50: '#fdf8ed',
          100: '#f9eeca',
          200: '#f2da92',
          300: '#ebc25a',
          400: '#e5ad35',
          500: '#c9a962',
          600: '#b88b3d',
          700: '#996d32',
          800: '#7d572e',
          900: '#674828',
        },
        accent: {
          50: '#eff6fc',
          100: '#d9eaf7',
          200: '#bcdbf2',
          300: '#8ec4e8',
          400: '#5aa6da',
          500: '#4a90d9',
          600: '#3d7bc4',
          700: '#3465a1',
          800: '#2f5684',
          900: '#2a496c',
        },
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-in-out',
        'slide-up': 'slideUp 0.3s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(-10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
};
