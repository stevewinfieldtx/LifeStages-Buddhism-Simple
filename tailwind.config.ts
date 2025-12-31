import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Buddhism - Deep navy/gold
        buddhism: {
          bg: '#1a1a2e',
          accent: '#c9a227',
          text: '#f0e6d3',
        },
        // Judaism - Deep blue/gold
        judaism: {
          bg: '#1a237e',
          accent: '#ffd700',
          text: '#f5f5f5',
        },
        // Islam - Deep green/gold
        islam: {
          bg: '#1b4332',
          accent: '#d4af37',
          text: '#f0f4f0',
        },
        // Bible - Deep burgundy/cream
        bible: {
          bg: '#2c1810',
          accent: '#c9a227',
          text: '#f5f0e6',
        },
        // Catholic - Deep purple/gold
        catholic: {
          bg: '#2d1f3d',
          accent: '#c9a227',
          text: '#f5f0f5',
        },
      },
      fontFamily: {
        serif: ['Georgia', 'Cambria', 'serif'],
        sans: ['system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 1s ease-in-out',
        'fade-out': 'fadeOut 1s ease-in-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeOut: {
          '0%': { opacity: '1' },
          '100%': { opacity: '0' },
        },
      },
    },
  },
  plugins: [],
}
export default config
