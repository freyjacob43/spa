/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'resort-sand': '#f6f5f2',
        'resort-cream': '#faf9f6',
        'resort-olive': '#6b705c',
        'resort-gold': '#d4af37',
        'resort-charcoal': '#232323',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['"Playfair Display"', 'serif'],
      },
    },
  },
  plugins: [],
}

