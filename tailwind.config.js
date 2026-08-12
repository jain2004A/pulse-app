/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        midnight: {
          DEFAULT: '#1B1A3A',
          dark: '#121124',
          card: '#24224D',
          border: '#322F63',
          hover: '#2E2B5C'
        },
        coral: {
          DEFAULT: '#FF6B6B',
          glow: '#FF8787',
          soft: '#FFE5E5'
        },
        amber: {
          DEFAULT: '#FFB347',
          glow: '#FFC570',
          soft: '#FFF3E0'
        },
        lavender: {
          DEFAULT: '#C9C2F0',
          soft: '#EBE8FB',
          dark: '#9389C9'
        },
        mint: {
          DEFAULT: '#4ECCA3',
          glow: '#70F3C8'
        },
        paper: {
          DEFAULT: '#FDF6F0',
          card: '#FFFFFF',
          border: '#EFE5DC',
          darkText: '#2B263B'
        }
      },
      fontFamily: {
        display: ['Plus Jakarta Sans', 'Outfit', 'sans-serif'],
        sans: ['Inter', 'sans-serif']
      },
      boxShadow: {
        'glow-coral': '0 0 25px -5px rgba(255, 107, 107, 0.4)',
        'glow-amber': '0 0 25px -5px rgba(255, 179, 71, 0.4)',
        'glow-mint': '0 0 25px -5px rgba(78, 204, 163, 0.4)',
        'glow-lavender': '0 0 25px -5px rgba(201, 194, 240, 0.3)',
        'pulse-ring': '0 0 40px -10px rgba(255, 107, 107, 0.5)',
      },
      animation: {
        'subtle-pulse': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
        'aurora': 'aurora 15s ease infinite',
        'shimmer': 'shimmer 2.5s infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        aurora: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        shimmer: {
          '100%': { transform: 'translateX(100%)' },
        }
      }
    },
  },
  plugins: [],
}
