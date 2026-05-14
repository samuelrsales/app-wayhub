import type { Config } from 'tailwindcss'

export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#FF4D4F',
          dark: '#D9363E',
          soft: '#FFF1F0'
        },
        accent: {
          DEFAULT: '#4048FD',
          soft: '#F0F2FF'
        },
        success: '#52C41A',
        warning: '#FAAD14',
        info: '#1890FF',
        error: '#FF4D4F',
        background: 'var(--color-background)',
        surface: 'var(--color-surface)',
        border: 'var(--color-border)',
        text: {
          strong: '#000000',
          default: '#1A1919',
          secondary: '#4D4C4C',
          muted: '#807F7E',
          disabled: '#B3B1B0'
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif']
      },
      borderRadius: {
        card: '16px',
        button: '30px'
      },
      boxShadow: {
        card: '4px 4px 20px rgba(0, 0, 0, 0.07)',
        soft: '0 1px 2px rgba(0, 0, 0, 0.12)'
      },
      spacing: {
        '1': '4px',
        '2': '8px',
        '3': '12px',
        '4': '16px',
        '5': '20px',
        '6': '24px',
        '8': '32px'
      }
    },
  },
  plugins: [],
} satisfies Config
