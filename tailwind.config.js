/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#1B2430',
          light: '#2A3542',
        },
        paper: {
          DEFAULT: '#F7F4EE',
          dark: '#EEE9DE',
        },
        teal: {
          DEFAULT: '#0F6B66',
          light: '#12857E',
          dark: '#0A4E4A',
        },
        gold: {
          DEFAULT: '#C9962C',
          light: '#E0B24F',
        },
        coral: {
          DEFAULT: '#E0575B',
          light: '#EB8184',
        },
        slate: {
          DEFAULT: '#5B6472',
          light: '#8A93A0',
        },
      },
      fontFamily: {
        display: ['Fraunces', 'serif'],
        body: ['Inter', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      boxShadow: {
        soft: '0 2px 10px rgba(27, 36, 48, 0.06)',
        card: '0 4px 20px rgba(27, 36, 48, 0.08)',
        lift: '0 8px 30px rgba(27, 36, 48, 0.12)',
      },
      borderRadius: {
        xl2: '1.25rem',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        fadeIn: 'fadeIn 0.2s ease-out',
      },
    },
  },
  plugins: [],
}
