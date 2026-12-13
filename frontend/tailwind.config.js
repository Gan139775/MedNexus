/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#142B4A',
          900: '#0E1F36',
          800: '#142B4A',
          700: '#1D3B63',
        },
        brand: {
          blue: '#2764D8',
          teal: '#0F9F92',
          bg: '#F4F8FC',
          text: '#172B4D',
          muted: '#718096',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      boxShadow: {
        card: '0 2px 12px rgba(20, 43, 74, 0.06)',
        'card-hover': '0 8px 24px rgba(20, 43, 74, 0.10)',
      },
    },
  },
  plugins: [],
};
