/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Core "blueprint & solder" palette — a deep ink navy paired with
        // a warm amber/gold accent, evoking circuit-board copper pads
        // and terminal glow rather than the generic cream/serif or
        // near-black/acid-green defaults.
        ink: {
          DEFAULT: '#0B1220',
          50: '#F4F6FA',
          100: '#E3E7EF',
          200: '#C3CADA',
          300: '#94A0BC',
          400: '#5E6C8F',
          500: '#3B4666',
          600: '#283248',
          700: '#1A2235',
          800: '#11172A',
          900: '#0B1220',
          950: '#070B14',
        },
        paper: {
          DEFAULT: '#EEF1F6',
          50: '#FFFFFF',
          100: '#F8F9FB',
          200: '#EEF1F6',
          300: '#E2E6EE',
        },
        amber: {
          DEFAULT: '#F2B705',
          50: '#FFF8E1',
          100: '#FFEDB3',
          200: '#FFE085',
          300: '#FFD257',
          400: '#F8C32E',
          500: '#F2B705',
          600: '#CC9A04',
          700: '#A67D03',
          800: '#806102',
          900: '#5A4401',
        },
        signal: {
          DEFAULT: '#36C5B0',
          dim: '#1F7A6E',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      backgroundImage: {
        'grid-light':
          'linear-gradient(to right, rgba(11,18,32,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(11,18,32,0.05) 1px, transparent 1px)',
        'grid-dark':
          'linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)',
      },
      backgroundSize: {
        grid: '32px 32px',
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(242,183,5,0.25), 0 8px 30px -8px rgba(242,183,5,0.35)',
        card: '0 10px 30px -12px rgba(11,18,32,0.25)',
        'card-dark': '0 10px 30px -12px rgba(0,0,0,0.6)',
      },
      animation: {
        blink: 'blink 1s step-end infinite',
        float: 'float 6s ease-in-out infinite',
      },
      keyframes: {
        blink: {
          '0%, 100%': { opacity: 1 },
          '50%': { opacity: 0 },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
}
