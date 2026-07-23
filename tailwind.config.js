/** @type {import('tailwindcss').Config} */
import colors from 'tailwindcss/colors';

export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        cream: '#fefdf8',
        gold: {
          50:  '#fefce8',
          100: '#fef9c3',
          200: '#fef08a',
          300: '#fde047',
          400: '#facc15',
          500: '#eab308',
          600: '#ca8a04',
          700: '#a16207',
          800: '#854d0e',
          900: '#713f12'
        },
        // extendemos la escala gray nativa y añadimos 750
        gray: {
          ...colors.gray,
          750: '#374151'
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['Playfair Display', 'serif']
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' }
        },
        floatx: {
          '0%, 100%': { transform: 'translateX(0px)' },
          '50%': { transform: 'translateX(20px)' }
        },
        bounceSides: {
          '0%, 20%, 60%, 100%': { transform: 'translateX(0)' },
          '40%': { transform: 'translateX(-10px)' },
          '80%': { transform: 'translateX(10px)' }
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' }
        }
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        floatx: 'floatx 8s ease-in-out infinite',
        'bounce-sides': 'bounceSides 1s ease-in-out',
        marquee: 'marquee 24s linear infinite'
      }
    }
  },
  plugins: []
};
