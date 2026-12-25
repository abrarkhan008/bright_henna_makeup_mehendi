/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#0B0807',
        espresso: '#140F0C',
        velvet: '#1E1612',
        gold: {
          DEFAULT: '#D4AF37',
          light: '#F4DCA0',
          muted: '#A6862C',
          deep: '#7D631C',
        },
        henna: {
          DEFAULT: '#7C2E1F',
          dark: '#4D1910',
          glow: '#B5533C',
        },
        ivory: {
          DEFAULT: '#FAF5EE',
          warm: '#F1E6D6',
          muted: '#C8B9A6',
        },
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', '"Cinzel"', 'Georgia', 'serif'],
        royal: ['"Cinzel"', '"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'gold-gradient':
          'linear-gradient(135deg, #B9922A 0%, #F4DCA0 45%, #D4AF37 70%, #8C6A1B 100%)',
        'gold-sheen':
          'linear-gradient(110deg, transparent 20%, rgba(244,220,160,0.35) 50%, transparent 80%)',
      },
      boxShadow: {
        gold: '0 0 40px -10px rgba(212, 175, 55, 0.35)',
        'gold-lg': '0 20px 60px -15px rgba(212, 175, 55, 0.25)',
        luxury: '0 30px 90px -25px rgba(0, 0, 0, 0.85)',
      },
      keyframes: {
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        spinSlow: {
          from: { transform: 'rotate(0deg)' },
          to: { transform: 'rotate(360deg)' },
        },
      },
      animation: {
        'float-slow': 'floatSlow 6s ease-in-out infinite',
        shimmer: 'shimmer 4s linear infinite',
        'spin-slow': 'spinSlow 40s linear infinite',
      },
    },
  },
  plugins: [],
};
