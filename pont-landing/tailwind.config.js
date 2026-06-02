/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        gold: {
          light: '#d4b483',
          DEFAULT: '#c9a96e',
          dark: '#b8945a',
        },
        carbon: '#1a1a1a',
        muted: '#6b6b6b',
        cream: '#faf9f7',
        surface: '#fefefe',
      },
      fontFamily: {
        serif: ['"Palatino Linotype"', 'Palatino', '"Book Antiqua"', 'serif'],
        sans: ['Calibri', '"Segoe UI"', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        DEFAULT: '8px',
        md: '10px',
        lg: '12px',
      },
      boxShadow: {
        hairline: '0 0 0 1px rgba(201,169,110,0.25)',
        card: '0 2px 16px rgba(0,0,0,0.06)',
        'card-hover': '0 8px 32px rgba(0,0,0,0.1)',
      },
    },
  },
  plugins: [],
}
