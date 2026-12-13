/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: '#1F3F8F',
        'primary-dark': '#183276',
        'primary-soft': '#E8EDF8',
        'primary-line': '#C9D3EA',
        paper: '#F6F5F1',
        ink: '#16181D',
        line: '#E2E0DA',
      },
      keyframes: {
        marquee: { to: { transform: 'translateX(-50%)' } },
      },
      animation: {
        marquee: 'marquee 38s linear infinite',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        arabic: ['"IBM Plex Sans Arabic"', 'sans-serif'],
        outfit: ['Outfit', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
