/*
 * DESIGN SYSTEM — Preset E: "Editorial Clean" (Professional Warmth)
 *
 * Identity: A premium service brand — trustworthy, polished, warm without being casual.
 * Image Mood: warm natural light, modern architecture, mountain landscapes,
 *             clean professional interiors, editorial photography.
 *
 * Palette:
 *   Primary:    Deep Navy     #1B2A4A
 *   Secondary:  Warm Teal     #3A7D7E
 *   Accent:     Soft Gold     #C4A265
 *   Background: Warm Ivory    #FAF8F5
 *   Text/Dark:  Charcoal      #2B2B2B
 *
 * Typography:
 *   Headings: "Playfair Display"
 *   Body:     "Inter"
 *   Data:     "JetBrains Mono"
 *   Drama:    "Playfair Display" Italic (hero serif)
 *
 * Hero Line Pattern: "[Service noun] built on" (Bold Sans) / "[Trust word]." (Massive Serif Italic)
 */

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#1B2A4A',
        secondary: '#3A7D7E',
        accent: '#C4A265',
        background: '#FAF8F5',
        dark: '#2B2B2B',
      },
      fontFamily: {
        heading: ['"Playfair Display"', 'Georgia', 'serif'],
        body: ['"Inter"', 'system-ui', 'sans-serif'],
        data: ['"JetBrains Mono"', 'monospace'],
      },
      fontSize: {
        'hero-label': ['0.75rem', { lineHeight: '1', letterSpacing: '0.2em' }],
        'hero-sans': ['1.25rem', { lineHeight: '1.2', letterSpacing: '-0.01em' }],
        'hero-drama': ['clamp(3rem, 8vw, 8rem)', { lineHeight: '0.95', letterSpacing: '-0.03em' }],
      },
      borderRadius: {
        'card': '2rem',
        'card-lg': '3rem',
      },
      transitionTimingFunction: {
        'magnetic': 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
        'bounce-spring': 'cubic-bezier(0.34, 1.56, 0.64, 1)',
      },
      animation: {
        'pulse-slow': 'pulse 3s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
};
