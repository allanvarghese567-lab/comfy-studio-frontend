/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#0a0a0b',
        surface: '#141416',
        'surface-2': '#1c1c1f',
        border: '#2a2a2e',
        muted: '#8a8a8a',
        accent: '#0b8ce9',
      },
    },
  },
  plugins: [],
}