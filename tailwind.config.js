/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ['class'],
  content: [
    './app/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['var(--font-display)', 'sans-serif'],
        body: ['var(--font-body)', 'sans-serif'],
        script: ['var(--font-script)', 'cursive'],
      },
      colors: {
        ink: 'var(--c-ink)',
        paper: 'var(--c-paper)',
        accent1: 'var(--c-accent1)',
        accent2: 'var(--c-accent2)',
        accent3: 'var(--c-accent3)',
      },
      borderRadius: {
        lg: '28px',
        md: '20px',
      },
      animation: {
        float1: 'float1 16s ease-in-out infinite',
        float2: 'float2 18s ease-in-out infinite',
        bob: 'bob 1.6s ease-in-out infinite',
        heartpop: 'heartpop .6s ease',
      },
      keyframes: {
        float1: { '0%,100%': { transform: 'translate(0,0)' }, '50%': { transform: 'translate(40px,60px)' } },
        float2: { '0%,100%': { transform: 'translate(0,0)' }, '50%': { transform: 'translate(-50px,-40px)' } },
        bob: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(8px)' } },
        heartpop: { '0%': { transform: 'scale(0)' }, '60%': { transform: 'scale(1.3)' }, '100%': { transform: 'scale(1)' } },
      },
    },
  },
  plugins: [],
};
