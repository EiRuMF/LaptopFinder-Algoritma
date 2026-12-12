/** Design token diambil dari desain Figma LaptopFinder. */
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: { sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'] },
      colors: {
        primary: { DEFAULT: '#7C83FD', hover: '#6A71F0', soft: '#EEF0FF', deep: '#5A60D6' },
        lavender: { DEFAULT: '#C7CEFF', soft: '#E9ECFF' },
        mint: { DEFAULT: '#8FE3C0', ink: '#1F6F54', soft: '#E3F8EF' },
        peach: { DEFAULT: '#FFC9B5', ink: '#A4492A', soft: '#FFF1EA' },
        teal: { DEFAULT: '#6FD6D6', ink: '#1B6B6B', soft: '#E0F7F7' },
        coral: { DEFAULT: '#FF9E9E', ink: '#A33A3A', soft: '#FFECEC' },
        ink: { DEFAULT: '#2B2D42', soft: '#8D8FA8' },
        night: { bg: '#1E2033', card: '#2A2D45', line: '#3A3E5E' },
      },
      boxShadow: { soft: '0 8px 30px rgba(124,131,253,0.10)' },
      borderRadius: { card: '20px' },
      keyframes: {
        shimmer: { '0%': { backgroundPosition: '-400px 0' }, '100%': { backgroundPosition: '400px 0' } },
        indeterminate: { '0%': { transform: 'translateX(-100%)' }, '100%': { transform: 'translateX(300%)' } },
      },
      animation: { shimmer: 'shimmer 1.4s infinite linear', indeterminate: 'indeterminate 1.2s infinite ease-in-out' },
    },
  },
  plugins: [],
};
