import { heroui } from '@heroui/react';

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    './index.html',
    './src/**/*.{ts,tsx}',
  ],
  plugins: [
    // heroui() — disabled due to @heroui/theme module resolution issues in development
    // The app renders with custom CSS styles defined in src/index.css
  ],
  theme: {
    extend: {
      colors: {
        // NOTE: Do NOT set `DEFAULT` under `base` because Tailwind's `text-base` (font-size: 1rem)
        // would also emit `color: var(--color-base)` and paint text the same color as the background.
        // `.bg-base` utilities are defined in src/index.css.
        base: {
          panel:   'var(--color-panel)',
          surface: 'var(--color-surface)',
          line:    'var(--color-line)',
        },
        violet: {
          50:  '#faf7ff',
          100: '#f0e6ff',
          200: '#e2d5ff',
          300: '#d8b8ff',
          400: '#b99af8',
          500: '#7136ce',
          600: '#6344ac',
          700: '#55406f',
          800: '#4a355e',
          900: '#332747',
          neon: 'var(--color-violet-neon)',
        },
        ghost: {
          ready:    'var(--color-ghost-ready)',
          blocked:  'var(--color-ghost-blocked)',
          verified: 'var(--color-ghost-verified)',
          caught:   'var(--color-ghost-caught)',
        },
        parchment: {
          DEFAULT: '#f5e6c8',
          dark:    '#e8d0a0',
          ink:     '#3b2a0e',
        },
        ink: {
          DEFAULT: 'var(--color-ink)',
          muted:   'var(--color-ink-muted)',
          faint:   'var(--color-ink-faint)',
        },
        bank: {
          bar:            'var(--bank-bar)',
          rail:           'var(--bank-rail)',
          card:           'var(--bank-card)',
          line:           'var(--bank-line)',
          sidebar:        'var(--bank-sidebar)',
          input:          'var(--bank-input)',
          nav:            'var(--bank-nav)',
          'nav-line':     'var(--bank-nav-line)',
          'dash':         '#c83f4b',
          'dash-fill':    'var(--bank-dash-fill)',
          tip:            'var(--bank-tip)',
          'tip-line':     '#561931',
          barrier:        'var(--bank-barrier)',
          'barrier-line': '#8f223a',
        },
        blocked:  '#ff727e',
        verified: '#84e0b2',
        warning:  '#f2cf91',
      },
      fontFamily: {
        sans:    ['"Bricolage Grotesque Variable"', '"Bricolage Grotesque"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['"Rubik Wet Paint"', 'fantasy'],
        ui:      ['"Bricolage Grotesque Variable"', '"Bricolage Grotesque"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono:    ['"JetBrains Mono"', '"Fira Code"', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        glow:         'var(--shadow-glow)',
        'glow-sm':    '0 0 10px rgba(189,166,214,0.18)',
        'glow-red':   '0 0 12px 2px rgba(255,114,126,0.35)',
        'glow-green': '0 0 12px 2px rgba(132,224,178,0.30)',
      },
      borderColor: {
        panel: 'var(--color-line)',
        glow:  '#bda6d6',
      },
      keyframes: {
        shimmer: {
          '0%,100%': { opacity: '1' },
          '50%':     { opacity: '0.55' },
        },
        'ghost-float': {
          '0%,100%': { transform: 'translateY(0px)' },
          '50%':     { transform: 'translateY(-10px)' },
        },
        'glow-pulse': {
          '0%,100%': { boxShadow: '0 0 10px 1px rgba(168,85,247,0.38)' },
          '50%':     { boxShadow: '0 0 22px 5px rgba(168,85,247,0.68)' },
        },
      },
      animation: {
        shimmer:      'shimmer 2.2s ease-in-out infinite',
        float:        'ghost-float 3.4s ease-in-out infinite',
        'glow-pulse': 'glow-pulse 2.6s ease-in-out infinite',
      },
    },
  },
};
