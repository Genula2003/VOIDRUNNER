/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cyber: {
          neon: '#bc00ff',
          blue: '#00f0ff',
          dark: '#050505',
          glass: 'rgba(10, 10, 10, 0.7)',
        }
      }
    },
  },
  plugins: [],
}
