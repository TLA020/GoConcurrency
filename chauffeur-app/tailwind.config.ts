import type { Config } from 'tailwindcss'

export default {
  content: [
    './components/**/*.{js,vue,ts}',
    './layouts/**/*.vue',
    './pages/**/*.vue',
    './plugins/**/*.{js,ts}',
    './app.vue',
    './error.vue',
  ],
  theme: {
    extend: {
      colors: {
        'chauffeur-darkest': '#0a0a0a',
        'chauffeur-darker': '#111111',
        'chauffeur-dark': '#1a1a1a',
        'chauffeur-mid': '#2a2a2a',
        'chauffeur-border': '#333333',
        'chauffeur-gold': '#c9a84c',
        'chauffeur-gold-light': '#e0c068',
        'chauffeur-gold-bright': '#f0d080',
        'chauffeur-gold-dark': '#a8882e',
        'chauffeur-gold-muted': 'rgba(201,168,76,0.15)',
        'chauffeur-text': '#e8e8e8',
        'chauffeur-text-muted': '#9a9a9a',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #c9a84c 0%, #e0c068 50%, #c9a84c 100%)',
        'dark-gradient': 'linear-gradient(180deg, #0a0a0a 0%, #1a1a1a 100%)',
        'hero-gradient': 'linear-gradient(160deg, #0a0a0a 0%, #1a1a0a 40%, #0a0a0a 100%)',
      },
      boxShadow: {
        gold: '0 0 20px rgba(201, 168, 76, 0.3)',
        'gold-sm': '0 0 10px rgba(201, 168, 76, 0.2)',
        luxury: '0 25px 50px rgba(0,0,0,0.8)',
      },
      animation: {
        'fade-up': 'fadeUp 0.6s ease-out forwards',
        'fade-in': 'fadeIn 0.8s ease-out forwards',
        scroll: 'scrollBounce 2s infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        scrollBounce: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(8px)' },
        },
      },
    },
  },
  plugins: [],
} satisfies Config
