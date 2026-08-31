/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        charcoal: {
          DEFAULT: '#0d0e0e',
          1: '#0d0e0e',
          2: '#141616',
          3: '#1b1d1d',
        },
        gold: {
          DEFAULT: '#d7a03a',
          light: '#f1c76d',
          dark: '#9e6a18',
          400: '#f1c76d',
          500: '#d7a03a',
          600: '#9e6a18',
        },
        text: {
          DEFAULT: '#f4f0e7',
          primary: '#f4f0e7',
          secondary: '#b9b8b1',
          muted: '#9d9d98',
          dark: '#111111',
        },
        line: {
          DEFAULT: 'rgba(215, 160, 58, 0.18)',
          subtle: 'rgba(255, 255, 255, 0.06)',
          gold: 'rgba(215, 160, 58, 0.18)',
        }
      },
      fontFamily: {
        sans: ['"DM Sans"', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        heading: ['"Manrope"', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        mono: ['"Space Mono"', 'monospace'],
      },
      letterSpacing: {
        eyebrow: '0.2em',
        widest: '0.25em',
      },
      backgroundImage: {
        'statement-gradient': 'linear-gradient(90deg, transparent 0%, rgba(215,160,58,.045) 100%)',
        'gold-glow': 'radial-gradient(circle at 50% 40%, rgba(215,160,58,.14), transparent 38%)',
        'ambient-gold': 'radial-gradient(circle at 85% 10%, rgba(215,160,58,.08), transparent 25%)',
      },
      animation: {
        'scroll-pulse': 'scrollPulse 1.5s ease-in-out infinite',
      },
      keyframes: {
        scrollPulse: {
          '0%, 100%': { transform: 'scaleY(.5)', transformOrigin: 'top', opacity: '0.3' },
          '50%': { transform: 'scaleY(1)', opacity: '1' },
        }
      }
    },
  },
  plugins: [],
}
