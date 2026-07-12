/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: {
          void: '#030A06',
          surface: '#060F09',
          panel: '#0A1A0E',
        },
        neon: {
          primary: '#00FF85',
          lime: '#AAFF00',
          teal: '#00FFD1',
        },
        text: {
          primary: '#FFFFFF',
          secondary: '#B8D4BE',
          muted: '#5A7A62',
        },
        danger: '#FF4545',
        warning: '#FFAA00',
        success: '#00FF85',
      },
      fontFamily: {
        display: ['Inter', 'sans-serif'],
        body: ['DM Sans', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      animation: {
        'neon-breathe': 'neon-breathe 2s ease-in-out infinite',
        'float': 'float 4s ease-in-out infinite',
        'scan-line': 'scan-line 6s linear infinite',
      },
      keyframes: {
        'neon-breathe': {
          '0%, 100%': { textShadow: '0 0 20px rgba(0,255,133,0.5), 0 0 40px rgba(0,255,133,0.3)' },
          '50%': { textShadow: '0 0 30px rgba(0,255,133,0.8), 0 0 60px rgba(0,255,133,0.5)' },
        },
        'float': {
          '0%, 100%': { transform: 'rotate(-12deg) translateY(0px)' },
          '50%': { transform: 'rotate(-12deg) translateY(-14px)' },
        },
        'scan-line': {
          '0%': { top: '-5%' },
          '100%': { top: '105%' },
        }
      }
    },
  },
  plugins: [],
}
