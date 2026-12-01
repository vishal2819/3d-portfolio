/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: '#0B0B13',
        'ink-elevated': '#12121A',
        'ink-card': '#16162A',
        paper: '#F4F1EA',
        'paper-muted': '#D4D1CA',
        'text-primary': '#F4F1EA',
        'text-secondary': '#9A989A',
        'text-muted': '#6B696B',
        accent: '#A8FF2E',
        'accent-hover': '#94E629',
        'accent-dim': 'rgba(168,255,46,0.08)',
        border: {
          subtle: '#2A2A3A',
          default: '#3A3A4A',
          strong: '#4A4A5A',
        },
      },
      fontFamily: {
        display: ['Syne', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      fontSize: {
        'display-xl': ['clamp(3.5rem, 8vw, 7rem)', { lineHeight: '0.95', letterSpacing: '-0.02em' }],
        'display-lg': ['clamp(2.5rem, 5vw, 4.5rem)', { lineHeight: '1.0', letterSpacing: '-0.02em' }],
        'display-md': ['clamp(2rem, 3.5vw, 3rem)', { lineHeight: '1.05', letterSpacing: '-0.01em' }],
        'body-lg': ['clamp(1.125rem, 1.25vw, 1.375rem)', { lineHeight: '1.65' }],
        body: ['clamp(1rem, 1.1vw, 1.125rem)', { lineHeight: '1.7' }],
        'caption-sm': ['0.75rem', { lineHeight: '1.5', letterSpacing: '0.12em' }],
        'caption': ['0.8125rem', { lineHeight: '1.5', letterSpacing: '0.08em' }],
      },
      spacing: {
        'section': 'clamp(5rem, 12vh, 10rem)',
        'section-narrow': 'clamp(3rem, 8vh, 6rem)',
      },
      maxWidth: {
        'viewport': '1440px',
        'content-wide': '1200px',
        'content-narrow': '800px',
      },
      borderRadius: {
        'xl': '1rem',
        '2xl': '1.25rem',
        '3xl': '1.75rem',
      },
      boxShadow: {
        'glow-accent': '0 0 40px rgba(168,255,46,0.15), 0 0 80px rgba(168,255,46,0.05)',
        'glow-subtle': '0 0 30px rgba(168,255,46,0.08)',
        'card': '0 4px 40px rgba(0,0,0,0.4), 0 1px 2px rgba(0,0,0,0.3)',
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out forwards',
        'slide-up': 'slideUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'scale-in': 'scaleIn 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) forwards',
        'countdown': 'countdown 1s linear infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        countdown: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.4' },
        },
      },
    },
  },
  plugins: [],
};
