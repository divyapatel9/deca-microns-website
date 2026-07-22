/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        mist: {
          50: '#EDF0F3',
          100: '#E1E6EB',
        },
        ink: {
          900: '#10182B',
        },
        copper: {
          500: '#B5652E',
        },
        brand: {
          50: '#f3f5fa',
          100: '#e7ebf4',
          200: '#cbd3e4',
          300: '#aab6d0',
          400: '#7182b0',
          500: '#4f67a2',
          600: '#2E4A93',
          700: '#334a83',
          800: '#283b69',
          900: '#10182B',
          950: '#0b1020',
        },
        accent: {
          50: '#fcf5ef',
          100: '#f6e4d6',
          200: '#ecc5a8',
          300: '#dfa06f',
          400: '#cf7c40',
          500: '#B5652E',
          600: '#954f25',
          700: '#773f21',
          800: '#62341e',
          900: '#512d1c',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Fraunces', 'Georgia', 'serif'],
      },
      boxShadow: {
        soft: '0 18px 50px -24px rgba(38, 36, 31, 0.22)',
        lift: '0 30px 70px -32px rgba(38, 36, 31, 0.3)',
        glow: '0 0 0 1px rgba(181,101,46,0.18), 0 24px 60px -24px rgba(181,101,46,0.28)',
      },
      backgroundImage: {
        'grid-fade':
          'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.07) 1px, transparent 0)',
        'noise':
          "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E\")",
      },
      keyframes: {
        float: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        shimmer: {
          '100%': { transform: 'translateX(100%)' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
