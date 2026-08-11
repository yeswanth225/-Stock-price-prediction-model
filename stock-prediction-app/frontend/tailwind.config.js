/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Custom color palette for fintech dashboard
        'dark': {
          900: '#0a0e14',
          800: '#11151c',
          700: '#1a1f29',
          600: '#242933',
        },
        'teal': {
          400: '#4fd1c5',
          500: '#38b2ac',
          600: '#319795',
        },
        'cyan': {
          400: '#67e8f9',
          500: '#06b6d4',
        }
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'glass': 'linear-gradient(135deg, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.05))',
      },
      backdropBlur: {
        xs: '2px',
      },
      boxShadow: {
        'glass': '0 8px 32px 0 rgba(31, 38, 135, 0.37)',
        'glow-teal': '0 0 20px rgba(79, 209, 197, 0.3)',
        'glow-cyan': '0 0 20px rgba(103, 232, 249, 0.3)',
      },
    },
  },
  plugins: [],
}
