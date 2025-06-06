/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f0f4f8',
          100: '#d9e2ec',
          200: '#bcccdc',
          300: '#9fb3c8',
          400: '#829ab1',
          500: '#4A6FA5',
          600: '#3e5a8a',
          700: '#334670',
          800: '#283455',
          900: '#1e2640'
        },
        secondary: {
          50: '#faf7f2',
          100: '#f0e6d6',
          200: '#e3d0b3',
          300: '#d4b88f',
          400: '#c4a06b',
          500: '#9E6240',
          600: '#8a5436',
          700: '#75462c',
          800: '#603822',
          900: '#4b2a18'
        },
        accent: {
          50: '#fdfcf8',
          100: '#f9f4e8',
          200: '#f3ebd0',
          300: '#ede1b8',
          400: '#e8d7a0',
          500: '#E8D2A6',
          600: '#d4be8f',
          700: '#c0aa78',
          800: '#ac9661',
          900: '#98824a'
        },
        wood: {
          50: '#faf8f5',
          100: '#f0ebe3',
          200: '#e3d5c7',
          300: '#d4bfa8',
          400: '#c4a889',
          500: '#9E6240',
          600: '#8a5436',
          700: '#75462c',
          800: '#603822',
          900: '#4b2a18'
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Inter', 'system-ui', 'sans-serif']
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem'
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'bounce-gentle': 'bounceGentle 2s infinite'
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' }
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' }
        },
        bounceGentle: {
          '0%, 100%': { transform: 'translateY(-5%)' },
          '50%': { transform: 'translateY(0)' }
        }
      },
      boxShadow: {
        'soft': '0 2px 15px -3px rgba(0, 0, 0, 0.07), 0 10px 20px -2px rgba(0, 0, 0, 0.04)',
        'medium': '0 4px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
        'strong': '0 10px 40px -10px rgba(0, 0, 0, 0.15), 0 2px 10px -2px rgba(0, 0, 0, 0.05)'
      }
    },
  },
  plugins: [],
};