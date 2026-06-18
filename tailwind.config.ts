/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/**/*.{js,ts,jsx,tsx}",
    "./src/app/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'mc-bg': '#0D0D0D',
        'mc-surface': '#1A1A1A',
        'mc-border': '#2B2B2B',
        'mc-white': '#FFFFFF',
        'mc-muted': '#888888',
        'mc-black': '#000000',
      },
      fontFamily: {
        'display': ['Bebas Neue', 'Impact', 'Arial Narrow', 'sans-serif'],
        'body': ['Inter', 'DM Sans', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'xs': '0.75rem',
        'sm': '0.875rem',
        'base': '1rem',
        'lg': '1.25rem',
        'xl': '1.5rem',
        '2xl': '2rem',
        '3xl': '3rem',
        'hero': 'clamp(4rem, 12vw, 10rem)',
      },
      spacing: {
        'section': '5rem',
        'content': '2rem',
      },
      borderRadius: {
        'none': '0px',
        'sm': '2px',
      },
      letterSpacing: {
        'wide-display': '0.02em',
        'wide-label': '0.12em',
        'wide-cta': '0.08em',
      },
    },
  },
  plugins: [],
}
