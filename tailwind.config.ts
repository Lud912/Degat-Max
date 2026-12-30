import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        night: '#1a0030',
        flame: '#ff003c',
        sun: '#ffd700',
        abyss: '#09090b',
        neon: {
          violet: '#a855f7',
          pink: '#ec4899',
          cyan: '#06b6d4',
          amber: '#f59e0b'
        }
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'Inter', 'sans-serif'],
        display: ['var(--font-bebas)', 'Bebas Neue', 'sans-serif']
      },
      backgroundImage: {
        'cosmic-gradient': 'radial-gradient(circle at top, rgba(255,0,60,0.16), transparent 30%), linear-gradient(180deg, #1a0030 0%, #090019 100%)'
      }
    }
  },
  plugins: []
};

export default config;
