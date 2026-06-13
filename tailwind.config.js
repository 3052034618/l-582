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
        abyss: {
          900: '#0a0416',
          800: '#1a0a2e',
          700: '#0d1b3e',
          600: '#162050',
        },
        gold: {
          400: '#f0d060',
          500: '#d4a843',
          600: '#b8922e',
        },
        rift: {
          400: '#33ffd6',
          500: '#00e5c7',
          600: '#00b89c',
        },
        legendary: '#ff6b35',
        epic: '#9b59b6',
        rare: '#3498db',
        uncommon: '#2ecc71',
        common: '#95a5a6',
      },
      fontFamily: {
        cinzel: ['"Cinzel Decorative"', 'serif'],
        medieval: ['"MedievalSharp"', 'cursive'],
        noto: ['"Noto Sans SC"', 'sans-serif'],
      },
      animation: {
        'glow-pulse': 'glow-pulse 2s ease-in-out infinite',
        'float': 'float 3s ease-in-out infinite',
        'spin-slow': 'spin 8s linear infinite',
        'shimmer': 'shimmer 2s linear infinite',
        'particle': 'particle 4s ease-in-out infinite',
        'ripple': 'ripple 1s ease-out',
        'pulse-ring': 'pulse-ring 1.5s ease-out infinite',
      },
      keyframes: {
        'glow-pulse': {
          '0%, 100%': { boxShadow: '0 0 5px rgba(212,168,67,0.3), 0 0 20px rgba(212,168,67,0.1)' },
          '50%': { boxShadow: '0 0 15px rgba(212,168,67,0.6), 0 0 40px rgba(212,168,67,0.3)' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        'shimmer': {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        'particle': {
          '0%, 100%': { opacity: '0', transform: 'translateY(0) scale(0.5)' },
          '50%': { opacity: '1', transform: 'translateY(-20px) scale(1)' },
        },
        'ripple': {
          '0%': { transform: 'scale(0.8)', opacity: '1' },
          '100%': { transform: 'scale(2.4)', opacity: '0' },
        },
        'pulse-ring': {
          '0%': { transform: 'scale(0.9)', opacity: '1' },
          '100%': { transform: 'scale(1.5)', opacity: '0' },
        },
      },
      backgroundImage: {
        'shimmer-gradient': 'linear-gradient(90deg, transparent, rgba(212,168,67,0.1), transparent)',
      },
    },
  },
  plugins: [],
};
