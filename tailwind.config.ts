import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        // Paleta oficial Egelte
        ink: {
          DEFAULT: '#183d62',
          50: '#f0f5fa',
          100: '#dbe6f0',
          200: '#b8cce0',
          300: '#8fadcc',
          400: '#5e89b1',
          500: '#3d6c95',
          600: '#2c547a',
          700: '#234363',
          800: '#183d62',
          900: '#0f2a44',
          950: '#091a2c',
        },
        cyan: {
          DEFAULT: '#00c6dc',
          50: '#ecfdff',
          100: '#cff7fb',
          200: '#a4eef6',
          300: '#67dfee',
          400: '#22c8de',
          500: '#00c6dc',
          600: '#0890a6',
          700: '#0e7287',
          800: '#155d6e',
          900: '#164d5d',
          950: '#06323f',
        },
        steel: {
          50: '#ffffff',
          100: '#fafafa',
          200: '#e5e5e5',
          300: '#d4d4d4',
          400: '#a3a3a3',
          500: '#9e9e9e',
          600: '#737373',
          700: '#525252',
          800: '#404040',
          900: '#262626',
        },
      },
      fontFamily: {
        display: ['var(--font-display)', 'system-ui', 'sans-serif'],
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
      },
      letterSpacing: {
        tightest: '-0.04em',
        snug: '-0.015em',
      },
      animation: {
        'fade-up': 'fade-up 0.7s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'fade-in': 'fade-in 0.6s ease-out forwards',
        'slide-in': 'slide-in 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'marquee': 'marquee 40s linear infinite',
        'grid-pulse': 'grid-pulse 6s ease-in-out infinite',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'slide-in': {
          '0%': { opacity: '0', transform: 'translateX(-30px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        'marquee': {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'grid-pulse': {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '0.8' },
        },
      },
      backgroundImage: {
        'grid-light': "linear-gradient(to right, rgba(24,61,98,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(24,61,98,0.06) 1px, transparent 1px)",
        'grid-dark': "linear-gradient(to right, rgba(0,198,220,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,198,220,0.08) 1px, transparent 1px)",
      },
    },
  },
  plugins: [],
};

export default config;
