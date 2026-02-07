import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          navy: '#0A0E27',
          darkNavy: '#1A1F3A',
          cardBg: '#15192D',
        },
        accent: {
          cyan: '#00D9FF',
          purple: '#7B2FFF',
          green: '#00FF88',
          blue: '#3B82F6',
        },
        text: {
          primary: '#E8E8E8',
          secondary: '#A0A0A0',
          tertiary: '#64748B',
          heading: '#F1F5F9',
        },
      },
      fontFamily: {
        heading: ['var(--font-space-grotesk)', 'sans-serif'],
        body: ['var(--font-inter)', 'sans-serif'],
        mono: ['var(--font-jetbrains-mono)', 'monospace'],
      },
      spacing: {
        'xs': '0.5rem',
        'sm': '1rem',
        'md': '1.5rem',
        'lg': '2rem',
        'xl': '3rem',
        '2xl': '4rem',
        '3xl': '6rem',
        '4xl': '8rem',
      },
      // Add min-touch-target utility
      minHeight: {
        'touch': '44px',
      },
      minWidth: {
        'touch': '44px',
      },
    },
  },
  plugins: [],
}
export default config
