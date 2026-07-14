import type { Config } from 'tailwindcss';

// Restplace Birthday Calendar design tokens
// Palette: warm ivory background, deep gold as the celebratory signature,
// a wine/burgundy accent (stained-glass echo) for contrast and CTAs.
const config: Config = {
  content: [
    './src/app/**/*.{ts,tsx}',
    './src/components/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        ivory: {
          50: '#FFFDF8',
          100: '#FBF6EB',
          200: '#F5EAD2',
        },
        gold: {
          300: '#E8C874',
          400: '#D4A94C',
          500: '#C99B3D',
          600: '#A87C28',
          700: '#8A631E',
        },
        wine: {
          400: '#8E3A4C',
          500: '#6B2737',
          600: '#511D2A',
          700: '#3A1420',
        },
        ink: {
          400: '#5C5044',
          500: '#3D3327',
          600: '#2B2118',
        },
      },
      fontFamily: {
        display: ['var(--font-fraunces)', 'ui-serif', 'Georgia', 'serif'],
        body: ['var(--font-work-sans)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'gold-glow': 'radial-gradient(120% 120% at 50% 0%, #FBF0D6 0%, #FBF6EB 45%, #F5EAD2 100%)',
        'celebration': 'linear-gradient(135deg, #E8C874 0%, #C99B3D 55%, #A87C28 100%)',
        'wine-glow': 'linear-gradient(135deg, #8E3A4C 0%, #6B2737 100%)',
      },
      boxShadow: {
        soft: '0 8px 30px -12px rgba(107, 39, 55, 0.18)',
        card: '0 2px 12px -2px rgba(43, 33, 24, 0.08)',
      },
      keyframes: {
        rise: {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        confettiFall: {
          '0%': { transform: 'translateY(-10%) rotate(0deg)', opacity: '0' },
          '10%': { opacity: '1' },
          '100%': { transform: 'translateY(120%) rotate(240deg)', opacity: '0' },
        },
        shimmer: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
      },
      animation: {
        rise: 'rise 0.5s ease-out both',
        confetti: 'confettiFall 2.4s ease-in forwards',
        shimmer: 'shimmer 6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};

export default config;
