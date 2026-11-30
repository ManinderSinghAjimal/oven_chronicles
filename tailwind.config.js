/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50:  '#fdf8f1',
          100: '#f8ecdb',
          200: '#f0d6b3',
          300: '#e6bb86',
          400: '#dca05b',
          500: '#cf8544',
          600: '#c06a34',
          700: '#a14f28',
          800: '#833d23',
          900: '#6c331f',
          950: '#3c170c',
        },
        espresso: {
          800: '#2c1c14',
          900: '#241711',
          950: '#1a0f0a',
        },
      },
      fontFamily: {
        serif: ['Fraunces', 'Georgia', 'serif'],
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(14px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.6s ease-out both',
        'fade-in': 'fade-in 0.5s ease-out both',
      },
      boxShadow: {
        'soft': '0 10px 40px -12px rgba(60, 23, 12, 0.25)',
      },
    },
  },
  plugins: [],
}
