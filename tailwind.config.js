/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Brand gold sampled from the logo (#C0A25A / #8B753F).
        gold: {
          50: '#fbf7ec',
          100: '#f5ecd4',
          200: '#ead9a8',
          300: '#ddc377',
          400: '#d0af5b',
          500: '#c0a25a',
          600: '#a58544',
          700: '#8b753f',
          800: '#6e5c33',
          900: '#5a4b2b',
          950: '#332a16',
        },
        // Deep bakehouse neutrals (dark sections).
        espresso: {
          700: '#3a2a1e',
          800: '#2c1c14',
          900: '#241711',
          950: '#170e09',
        },
        // Kept for backwards compatibility with existing pages.
        brand: {
          50:  '#fbf7ec',
          100: '#f5ecd4',
          200: '#ead9a8',
          300: '#ddc377',
          400: '#d0af5b',
          500: '#c0a25a',
          600: '#a58544',
          700: '#8b753f',
          800: '#6e5c33',
          900: '#5a4b2b',
          950: '#332a16',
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
        'ken-burns': {
          '0%': { transform: 'scale(1)' },
          '100%': { transform: 'scale(1.08)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.6s ease-out both',
        'fade-in': 'fade-in 0.5s ease-out both',
        'ken-burns': 'ken-burns 18s ease-out both',
        marquee: 'marquee 30s linear infinite',
      },
      boxShadow: {
        'soft': '0 10px 40px -12px rgba(23, 14, 9, 0.25)',
        'lift': '0 20px 50px -16px rgba(23, 14, 9, 0.35)',
        'glow': '0 0 40px -8px rgba(192, 162, 90, 0.45)',
      },
    },
  },
  plugins: [],
}