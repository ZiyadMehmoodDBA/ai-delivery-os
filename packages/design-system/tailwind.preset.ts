import type { Config } from 'tailwindcss'

const preset: Partial<Config> = {
  theme: {
    extend: {
      colors: {
        'bg-app':      '#f7f8fa',
        'bg-hover':    '#f0f2f5',
        'border-app':  '#e4e6ea',
        'border-light':'#eff0f3',
        primary:       '#111827',
        secondary:     '#6b7280',
        muted:         '#9ca3af',
        blue: {
          DEFAULT: '#2563eb',
          soft:    '#eff6ff',
          mid:     '#dbeafe',
          dark:    '#1e40af',
        },
        green: {
          DEFAULT: '#16a34a',
          soft:    '#f0fdf4',
          mid:     '#dcfce7',
        },
        orange: {
          DEFAULT: '#ea580c',
          soft:    '#fff7ed',
          mid:     '#fed7aa',
        },
        red: {
          DEFAULT: '#dc2626',
          soft:    '#fef2f2',
        },
        purple: {
          DEFAULT: '#7c3aed',
          soft:    '#faf5ff',
          mid:     '#e9d5ff',
        },
      },
      borderRadius: {
        app:    '12px',
        'app-sm': '8px',
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
      },
      fontSize: {
        'label':   ['10px', { lineHeight: '1.4' }],
        'meta':    ['11px', { lineHeight: '1.4' }],
        'caption': ['12px', { lineHeight: '1.5' }],
        'body-sm': ['13px', { lineHeight: '1.5' }],
        'body':    ['13.5px', { lineHeight: '1.5' }],
        'base':    ['14px', { lineHeight: '1.6' }],
      },
      spacing: {
        '18': '72px',
        '22': '88px',
        sidebar: '220px',
        topbar:  '56px',
      },
    },
  },
}

export default preset
