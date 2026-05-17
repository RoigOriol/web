/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx,js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Inter"', 'system-ui', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"Geist Mono"', 'monospace'],
      },
      colors: {
        base: {
          bg: 'var(--background)',
          surface: 'var(--surface)',
          fg: 'var(--foreground)',
          muted: 'var(--foreground-muted)',
          accent: 'var(--accent)',
          'accent-hover': 'var(--accent-hover)',
          border: 'var(--border)',
        },
        // Keep shadcn tokens
        background: 'var(--background)',
        foreground: 'var(--foreground)',
        border: 'var(--border)',
        primary: { DEFAULT: 'var(--foreground)', foreground: 'var(--background)' },
        secondary: { DEFAULT: 'var(--surface)', foreground: 'var(--foreground)' },
        muted: { DEFAULT: 'var(--surface)', foreground: 'var(--foreground-muted)' },
        accent: { DEFAULT: 'var(--accent)', foreground: 'var(--background)' },
        destructive: { DEFAULT: '#C0392B', foreground: '#FAF9F7' },
        card: { DEFAULT: 'var(--surface)', foreground: 'var(--foreground)' },
        input: 'var(--border)',
        ring: 'var(--accent)',
        popover: { DEFAULT: 'var(--surface)', foreground: 'var(--foreground)' },
      },
      borderRadius: {
        none: '0',
        sm: '2px',
        DEFAULT: '2px',
        md: '2px',
        lg: '2px',
        full: '9999px',
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '30': '7.5rem',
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
        'curtain': {
          '0%': { clipPath: 'inset(0 100% 0 0)' },
          '100%': { clipPath: 'inset(0 0% 0 0)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.7s ease forwards',
        'fade-in': 'fade-in 0.5s ease forwards',
        'curtain': 'curtain 0.6s cubic-bezier(0.76,0,0.24,1) forwards',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
};
