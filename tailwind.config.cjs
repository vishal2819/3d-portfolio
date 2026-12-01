/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: '#0B0B13',
        'ink-elevated': '#12121A',
        paper: '#F4F1EA',
        'paper-elevated': '#FFFFFF',
        'text-primary': '#F4F1EA',
        'text-secondary': '#9A989A',
        'text-muted': '#6B696B',
        accent: '#A8FF2E',
        'accent-hover': '#94E629',
        border: {
          subtle: '#2A2A3A',
          default: '#3A3A4A',
          strong: '#4A4A5A',
        },
        primary: '#0B0B13',
        secondary: '#9A989A',
        tertiary: '#6B696B',
      },
      fontFamily: {
        display: ['Syne', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      fontSize: {
        'display-lg': ['clamp(2.5rem, 5vw, 4.5rem)', { lineHeight: '1.1' }],
        'display-md': ['clamp(2rem, 3.5vw, 3rem)', { lineHeight: '1.1' }],
        'body-lg': ['clamp(1.125rem, 1.25vw, 1.25rem)', { lineHeight: '1.6' }],
        body: ['clamp(1rem, 1vw, 1.125rem)', { lineHeight: '1.6' }],
        'body-sm': ['clamp(0.875rem, 0.9vw, 1rem)', { lineHeight: '1.5' }],
        'mono-xs': ['0.75rem', { lineHeight: '1.5' }],
      },
      transitionDuration: {
        fast: '150ms',
        DEFAULT: '200ms',
        slow: '300ms',
      },
      spacing: {
        section: 'clamp(5rem, 10vw, 9rem)',
      },
    },
  },
  plugins: [],
};
