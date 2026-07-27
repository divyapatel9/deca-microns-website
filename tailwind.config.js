/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Bone / limestone paper — the site's light ground.
        mist: {
          50: '#F3F0E8',
          100: '#E9E2D1',
        },
        // Graphite — the site's dark, monumental ground. Kept a shade
        // lighter than near-black so large dark sections read as slate,
        // not a void.
        ink: {
          900: '#282D35',
        },
        // Brass — the single sharp accent.
        copper: {
          500: '#B08432',
        },
        // Warm neutral (stone) — body text, hairlines, secondary surfaces.
        // 400-700 are tuned dark enough to hold contrast even under the
        // opacity modifiers used for de-emphasized labels/captions.
        brand: {
          50: '#F7F5EF',
          100: '#EDEAE0',
          200: '#DAD5C7',
          300: '#A69C86',
          400: '#847A64',
          500: '#645B47',
          600: '#3D372C',
          700: '#2A251D',
          800: '#201C16',
          900: '#16181B',
          950: '#0E0F10',
        },
        // Brass scale — for gradients/tints derived from the accent.
        accent: {
          50: '#FBF6EC',
          100: '#F3E7C9',
          200: '#E6CE93',
          300: '#D3AD5C',
          400: '#BE9140',
          500: '#B08432',
          600: '#96701F',
          700: '#785A18',
          800: '#5E4614',
          900: '#4A3711',
        },
      },
      fontFamily: {
        sans: ['Sora', 'system-ui', 'sans-serif'],
        display: ['Marcellus', 'Georgia', 'serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        soft: '0 18px 50px -24px rgba(22, 24, 27, 0.28)',
        lift: '0 30px 70px -32px rgba(22, 24, 27, 0.36)',
        glow: '0 0 0 1px rgba(176,132,50,0.18), 0 24px 60px -24px rgba(176,132,50,0.30)',
      },
      backgroundImage: {
        'grid-fade':
          'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.07) 1px, transparent 0)',
        'noise':
          "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E\")",
      },
    },
  },
  plugins: [],
}
