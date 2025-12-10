/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Space Grotesk', 'sans-serif'],
      },
      colors: {
        primary: '#0F172A', // Slate 900
        secondary: '#1E293B', // Slate 800
        accent: '#38BDF8', // Sky 400
        accentHover: '#0EA5E9', // Sky 500
        success: '#10B981', // Emerald 500
        'redbull': '#DC2626',
        'pho': '#D97706',
        'pizza': '#F59E0B',
        'cafe': '#78350F',
      },
      animation: {
        'bounce-slow': 'bounce 3s infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        }
      }
    },
  },
  plugins: [],
}