/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        joy: {
          navy: '#06172D',
          ocean: '#092A4C',
          white: '#FFFFFF',
          sky: '#EAF4FF',
          gold: '#FFC629',
          ink: '#10243B',
        }
      },
      fontFamily: {
        serif: ['Playfair Display', 'Playfair Display Fallback', 'Georgia', 'serif'],
        sans: ['Plus Jakarta Sans', 'Plus Jakarta Sans Fallback', 'system-ui', 'sans-serif'],
        display: [
          'Manrope',
          'Manrope Fallback',
          'Plus Jakarta Sans',
          'Plus Jakarta Sans Fallback',
          'system-ui',
          'sans-serif',
        ],
      },
      boxShadow: {
        editorial: '0 24px 60px -15px rgba(6, 23, 45, 0.14)',
        navy: '0 30px 80px -20px rgba(6, 23, 45, 0.65)',
      }
    },
  },
  plugins: [],
}
