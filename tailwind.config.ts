import type { Config } from 'tailwindcss'
import forms from '@tailwindcss/forms'
import containerQueries from '@tailwindcss/container-queries'

const config: Config = {
  darkMode: 'class',
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './content/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'koda-bg': 'var(--koda-bg)',
        'koda-bg-elevated': 'var(--koda-bg-elevated)',
        'koda-surface': 'var(--koda-surface)',
        'koda-surface-2': 'var(--koda-surface-2)',
        'koda-border': 'var(--koda-border)',
        'koda-border-strong': 'var(--koda-border-strong)',
        'koda-text': 'var(--koda-text)',
        'koda-muted': 'var(--koda-muted)',
        'koda-primary': 'var(--koda-primary)',
        'koda-primary-hover': 'var(--koda-primary-hover)',
        'koda-on-primary': 'var(--koda-on-primary)',
        'koda-primary-text': 'var(--koda-primary-text)',
        'koda-primary-soft': 'var(--koda-primary-soft)',
        'koda-device-navy': 'var(--koda-device-navy)',
        'koda-on-navy': 'var(--koda-on-navy)',
        'koda-on-navy-muted': 'var(--koda-on-navy-muted)',
        'koda-glow': 'var(--koda-glow)',
      },
      borderRadius: {
        'koda-sm': '12px',
        'koda-md': '20px',
        'koda-lg': '28px',
      },
      boxShadow: {
        'koda-sm': 'var(--koda-shadow-sm)',
        'koda-md': 'var(--koda-shadow-md)',
        'koda-lg': 'var(--koda-shadow-lg)',
        'koda-glow': 'var(--koda-shadow-glow)',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'Inter', 'system-ui', 'sans-serif'],
        display: ['var(--font-space-grotesk)'],
      },
      fontSize: {
        'koda-display': ['clamp(36px, 4.6vw, 64px)', { lineHeight: '1.06', letterSpacing: '-0.035em', fontWeight: '700' }],
        'koda-h2': ['clamp(26px, 3.1vw, 44px)', { lineHeight: '1.1', letterSpacing: '-0.03em', fontWeight: '700' }],
        'koda-h3': ['clamp(19px, 1.8vw, 24px)', { lineHeight: '1.2', letterSpacing: '-0.02em', fontWeight: '600' }],
        'koda-eyebrow': ['11px', { lineHeight: '1.2', letterSpacing: '0.09em', fontWeight: '600' }],
      },
      transitionTimingFunction: {
        koda: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
    },
  },
  plugins: [forms, containerQueries],
}

export default config
