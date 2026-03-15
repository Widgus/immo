/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#141413',
          2: '#3C3B3A',
          3: '#7A7977',
        },
        parchment: {
          DEFAULT: '#FAF9F5',
          2: '#F0EFEA',
          3: '#E8E7E2',
        },
        signal: {
          orange: '#D97757',
          'orange-hover': '#C4684A',
          'orange-glow': '#F4C49A',
          'orange-light': '#FBE9D8',
          teal: '#4CA3C0',
          'teal-light': '#C4E2EE',
          sage: '#6BB89A',
          'sage-light': '#C8E8DA',
        },
      },
      fontFamily: {
        brand: ['Plus Jakarta Sans', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-up': 'fadeUp 0.6s ease-out forwards',
        'glow-pulse': 'glowPulse 3s ease-in-out infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        glowPulse: {
          '0%, 100%': { opacity: '0.5' },
          '50%': { opacity: '0.9' },
        },
      },
    },
  },
  plugins: [],
}
