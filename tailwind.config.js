/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './src/views/**/*.ejs',
    './public/js/**/*.js',
    './src/services/**/*.js',
    './src/routes/**/*.js'
  ],
  safelist: [
    'bg-emerald-500/20', 'text-emerald-400', 'border-emerald-500/40', 'shadow-emerald-500/10',
    'bg-rose-500/20', 'text-rose-400', 'border-rose-500/40', 'shadow-rose-500/10',
    'bg-blue-500/20', 'text-blue-400', 'border-blue-500/40', 'shadow-blue-500/10',
    '-translate-y-2', 'translate-y-0', 'opacity-0', 'opacity-100'
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['-apple-system', 'BlinkMacSystemFont', '"SF Pro Text"', '"SF Pro Display"', '"Inter"', 'system-ui', 'sans-serif'],
        display: ['-apple-system', 'BlinkMacSystemFont', '"SF Pro Display"', '"Inter"', 'system-ui', 'sans-serif'],
        serif: ['-apple-system', 'BlinkMacSystemFont', '"SF Pro Display"', '"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"Plus Jakarta Sans"', '"Outfit"', '"SF Mono"', '"JetBrains Mono"', 'monospace'],
        numeral: ['"Plus Jakarta Sans"', '"Outfit"', '-apple-system', 'BlinkMacSystemFont', 'system-ui', 'sans-serif'],
      },
      colors: {
        surface: {
          base: '#F5F5F7',
          raised: '#FFFFFF',
          overlay: '#E8E8ED',
          border: 'rgba(0, 0, 0, 0.08)',
          'border-light': 'rgba(0, 0, 0, 0.04)',
        },
        content: {
          primary: '#1D1D1F',
          secondary: '#86868B',
          tertiary: '#A1A1A6',
          inverse: '#FFFFFF',
        },
        primary: {
          DEFAULT: '#0071E3',
          light: '#2997FF',
          dark: '#0077ED',
          subtle: 'rgba(0, 113, 227, 0.08)',
          accent: '#FF9F0A',
        },
        gain: {
          DEFAULT: '#34C759',
          light: '#30D158',
          subtle: 'rgba(52, 199, 89, 0.12)',
        },
        loss: {
          DEFAULT: '#FF3B30',
          light: '#FF453A',
          subtle: 'rgba(255, 59, 48, 0.12)',
        },
        warning: '#FF9F0A',
        info: '#0071E3',
      },
      boxShadow: {
        'apple': '0 2px 14px rgba(0, 0, 0, 0.04), 0 1px 3px rgba(0, 0, 0, 0.02)',
        'apple-hover': '0 12px 32px rgba(0, 0, 0, 0.08), 0 2px 6px rgba(0, 0, 0, 0.04)',
        'apple-card': '0 4px 20px -2px rgba(0, 0, 0, 0.05)',
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.04)',
        'glass-hover': '0 20px 40px -15px rgba(0, 113, 227, 0.15)',
        'elevated': '0 10px 30px -5px rgba(0, 0, 0, 0.05)',
        'card': '0 1px 3px 0 rgba(0, 0, 0, 0.04)',
      },
      borderRadius: {
        'apple': '22px',
        'apple-lg': '28px',
        'apple-xl': '34px',
      },
      animation: {
        'ticker': 'tickerTapeScroll 40s linear infinite',
        'marquee': 'tickerTapeScroll 40s linear infinite',
        'float': 'float 6s ease-in-out infinite',
        'float-slow': 'float 9s ease-in-out infinite',
        'pulse-subtle': 'pulseGlow 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'shimmer': 'shimmer 2.5s linear infinite',
      },
      keyframes: {
        tickerTapeScroll: {
          '0%': { transform: 'translate3d(0, 0, 0)' },
          '100%': { transform: 'translate3d(-50%, 0, 0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.85', transform: 'scale(1.02)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
    },
  },
  plugins: [],
};
