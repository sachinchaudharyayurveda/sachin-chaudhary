/** @type {import('tailwindcss').Config} */
module.exports = {
    blocklist: ["overline"],
    darkMode: ["class"],
    content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html"
  ],
  theme: {
    extend: {
      colors: {
        ivory: '#FAF7F2',
        sand: '#F0EAE0',
        forest: {
          DEFAULT: '#1E3A2F',
          deep: '#142820',
          light: '#E8EFEA'
        },
        gold: {
          DEFAULT: '#C49A45',
          soft: '#FAF3E3'
        },
        charcoal: '#1C1917',
        earth: '#57534E'
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Martel', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', '"Noto Sans Devanagari"', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        hindi: ['Martel', '"Cormorant Garamond"', 'serif']
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)'
      },
      keyframes: {
        'accordion-down': { from: { height: '0' }, to: { height: 'var(--radix-accordion-content-height)' } },
        'accordion-up': { from: { height: 'var(--radix-accordion-content-height)' }, to: { height: '0' } },
        'spin-slow': { from: { transform: 'rotate(0deg)' }, to: { transform: 'rotate(360deg)' } },
        'float-soft': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' }
        }
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
        'spin-slow': 'spin-slow 26s linear infinite',
        'float-soft': 'float-soft 7s ease-in-out infinite'
      }
    }
  },
  plugins: [require("tailwindcss-animate")],
};
