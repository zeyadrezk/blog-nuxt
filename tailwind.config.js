/** @type {import('tailwindcss').Config} */
export default {
  content: ['./app/**/*.{vue,js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#020617',
        },
      },
      boxShadow: {
        glow: '0 25px 60px rgba(15, 23, 42, 0.35)',
      },
      animation: {
        float: 'float 10s ease-in-out infinite',
        appear: 'appear 0.55s ease-out',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        appear: {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
