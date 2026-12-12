/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        sans: ['"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['ui-monospace', '"SF Mono"', 'Menlo', 'Monaco', 'monospace'],
      },
      colors: {
        canvas: '#FBFBF9',
        dawn: '#F6E7E0',
        morning: '#E4EEF2',
        night: '#070B1C',
        dusk: '#B8AFC4',
        card: '#FFFFFF',
        line: '#E4E4E2',
        ink: '#1D1D1F',
        inkMuted: '#6E6E73',
        accent: '#FF703A',
        accentHover: '#E85D2A',
      },
      transitionTimingFunction: {
        'out-expo': 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
    },
  },
  plugins: [],
};
