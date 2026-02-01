/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Dark mode base colors (lighter for less harsh shadows)
        'dark': {
          900: '#111111',
          800: '#1a1a1a',
          700: '#242424',
          600: '#2e2e2e',
          500: '#3a3a3a',
        },
        // Neon accent - Lime Green (primary)
        'neon': {
          50: '#f0fdf4',
          100: '#dcfce7',
          200: '#bbf7d0',
          300: '#86efac',
          400: '#4ade80',
          500: '#22c55e',
          600: '#16a34a',
          DEFAULT: '#39ff14', // Electric lime
        },
        // Electric Blue (secondary accent)
        'electric': {
          DEFAULT: '#00d4ff',
          dark: '#0099cc',
        },
        // Hot accent colors
        'hot-red': '#ff3131',
        'hot-purple': '#bf00ff',
      },
      fontFamily: {
        'display': ['Bebas Neue', 'sans-serif'],
        'sans': ['Inter', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        'ultra-wide': '0.25em',
        'mega': '0.35em',
      },
      animation: {
        'pulse-neon': 'pulse-neon 2s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'slide-up': 'slide-up 0.6s ease-out',
        'fade-in': 'fade-in 0.8s ease-out',
      },
      keyframes: {
        'pulse-neon': {
          '0%, 100%': { 
            boxShadow: '0 0 5px #39ff14, 0 0 10px #39ff14, 0 0 20px #39ff14',
            opacity: '1' 
          },
          '50%': { 
            boxShadow: '0 0 10px #39ff14, 0 0 20px #39ff14, 0 0 40px #39ff14',
            opacity: '0.8' 
          },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        'glow': {
          '0%': { textShadow: '0 0 10px #39ff14, 0 0 20px #39ff14' },
          '100%': { textShadow: '0 0 20px #39ff14, 0 0 40px #39ff14, 0 0 60px #39ff14' },
        },
        'slide-up': {
          '0%': { transform: 'translateY(30px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-neon': 'linear-gradient(135deg, #39ff14 0%, #00d4ff 100%)',
        'gradient-dark': 'linear-gradient(180deg, #0a0a0a 0%, #1a1a1a 100%)',
      },
    },
  },
  plugins: [],
}
