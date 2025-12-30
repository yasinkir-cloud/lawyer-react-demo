/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        midnight: '#0f172a',
        ivory: '#f8fafc',
        accent: '#c5a47e',
        graphite: '#111827'
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif']
      },
      boxShadow: {
        soft: '0 10px 60px rgba(15, 23, 42, 0.12)'
      }
    }
  },
  plugins: []
};

