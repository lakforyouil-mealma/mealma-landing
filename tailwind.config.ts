import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        cream: 'var(--cream)',
        'cream-soft': 'var(--cream-soft)',
        beige: 'var(--beige)',
        'beige-deep': 'var(--beige-deep)',
        espresso: 'var(--espresso)',
        'espresso-soft': 'var(--espresso-soft)',
        'accent-lilac': 'var(--accent-lilac)',
      },
      fontFamily: {
        serif: ['var(--font-cormorant)', 'serif'],
        sans: ['var(--font-heebo)', 'system-ui', 'sans-serif'],
      },
      transitionTimingFunction: {
        ease: 'cubic-bezier(0.32, 0.72, 0, 1)',
      },
    },
  },
  plugins: [],
};

export default config;
