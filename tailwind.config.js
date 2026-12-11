/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'ui-sans-serif', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        canvas: 'rgb(var(--bg-canvas-rgb) / <alpha-value>)',
        surface: 'rgb(var(--bg-surface-rgb) / <alpha-value>)',
        surfaceMuted: 'rgb(var(--bg-surface-muted-rgb) / <alpha-value>)',
        ink: 'rgb(var(--ink-rgb) / <alpha-value>)',
        inkMuted: 'rgb(var(--ink-muted-rgb) / <alpha-value>)',
        inkSubtle: 'rgb(var(--ink-subtle-rgb) / <alpha-value>)',
        line: 'var(--border-line)',
        lineStrong: 'var(--border-line-strong)',
        accent: 'rgb(var(--accent-rgb) / <alpha-value>)',
        accentHover: 'rgb(var(--accent-hover-rgb) / <alpha-value>)',
        accentSoft: 'var(--accent-soft)',
        btnPrimary: 'rgb(var(--btn-primary-bg-rgb) / <alpha-value>)',
        btnPrimaryFg: 'rgb(var(--btn-primary-fg-rgb) / <alpha-value>)',
      },
      keyframes: {
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(calc(-100% - var(--gap)))' },
        },
        'marquee-vertical': {
          from: { transform: 'translateY(0)' },
          to: { transform: 'translateY(calc(-100% - var(--gap)))' },
        },
      },
      animation: {
        marquee: 'marquee var(--duration) linear infinite',
        'marquee-vertical': 'marquee-vertical var(--duration) linear infinite',
      },
      transitionTimingFunction: {
        'out-expo': 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
    },
  },
  plugins: [],
};
