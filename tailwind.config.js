/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ocean: {
          950: '#04070d',
          900: '#070c16',
          800: '#0b1322',
          700: '#0f1c30',
          600: '#16273f',
          500: '#1f3552',
          400: '#2c4a6e',
        },
        navy: {
          950: '#0a0f1a',
          900: '#0e1525',
          800: '#141d33',
          700: '#1c2845',
        },
        gold: {
          50: '#fbf6e9',
          100: '#f7edcf',
          200: '#efdb9f',
          300: '#e7c970',
          400: '#dcb24a',
          500: '#c99a2e',
          600: '#a87a23',
          700: '#835d1d',
        },
        ivory: {
          50: '#fdfbf6',
          100: '#f8f3e8',
          200: '#efe6d2',
          300: '#e3d4b3',
        },
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'serif'],
        sans: ['"Jost"', 'system-ui', 'sans-serif'],
        script: ['"Marcellus"', 'serif'],
      },
      backdropBlur: {
        xs: '2px',
      },
      animation: {
        'shimmer': 'shimmer 3s linear infinite',
        'float-slow': 'floatSlow 8s ease-in-out infinite',
        'glow-pulse': 'glowPulse 4s ease-in-out infinite',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        glowPulse: {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '0.8' },
        },
      },
    },
  },
  plugins: [],
};
