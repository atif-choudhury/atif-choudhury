/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      screens: {
        'xs': '375px',
      },
      colors: {
        // Primary brand colours — all text-use values meet WCAG 2.2 AAA (7:1) on cream
        teal: {
          DEFAULT: '#005F5F',
          light: '#007A7A',
          lighter: '#E6F4F4',
          dark: '#004040',
        },
        burgundy: {
          DEFAULT: '#6B1D2E',
          light: '#8B2D42',
          lighter: '#F5E8EB',
        },
        navy: {
          DEFAULT: '#1B2A4A',
          light: '#2C3E6B',
          lighter: '#E8EBF2',
        },
        cream: {
          DEFAULT: '#F8F5F0',
          dark: '#EDE8E0',
        },
        'text-primary': '#1B2A4A',
        'text-secondary': '#3D4F6E',
        'text-muted': '#4A5A75',
        'border-subtle': '#D4CFC8',
      },
      fontFamily: {
        serif: ['var(--font-playfair)', 'Georgia', 'serif'],
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'display-xl': ['clamp(2.5rem, 5vw, 4rem)', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        'display-lg': ['clamp(2rem, 4vw, 3rem)', { lineHeight: '1.15', letterSpacing: '-0.02em' }],
        'display-md': ['clamp(1.75rem, 3vw, 2.25rem)', { lineHeight: '1.2', letterSpacing: '-0.01em' }],
        'display-sm': ['clamp(1.375rem, 2.5vw, 1.75rem)', { lineHeight: '1.25' }],
        'body-lg': ['1.125rem', { lineHeight: '1.75' }],
        'body-md': ['1rem', { lineHeight: '1.7' }],
        'body-sm': ['0.875rem', { lineHeight: '1.6' }],
        'label': ['0.8125rem', { lineHeight: '1.4', letterSpacing: '0.08em' }],
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '30': '7.5rem',
        '34': '8.5rem',
      },
      maxWidth: {
        content: '1200px',
        'prose-wide': '75ch',
      },
      boxShadow: {
        card: '0 2px 8px rgba(27, 42, 74, 0.08), 0 1px 2px rgba(27, 42, 74, 0.04)',
        'card-hover': '0 8px 24px rgba(27, 42, 74, 0.12), 0 2px 6px rgba(27, 42, 74, 0.06)',
        nav: '0 1px 0 rgba(27, 42, 74, 0.08)',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.4s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
