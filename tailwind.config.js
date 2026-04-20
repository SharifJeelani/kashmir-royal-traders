/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brown: {
          primary: '#3B1F0A',
          secondary: '#2A1305',
          light: '#5C3317',
        },
        gold: {
          DEFAULT: '#C8860A',
          light: '#F5D89A',
          dark: '#8B6008',
        },
        cream: '#FDF6EC',
        btnbrown: '#8B3A1A',
      },
      fontFamily: {
        playfair: ['"Playfair Display"', 'serif'],
        lato: ['Lato', 'sans-serif'],
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
    require('@tailwindcss/forms'),
  ],
};
