/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        void: '#0c0d10',
        obsidian: '#14161b',
        elevated: '#1b1e25',
        ink: '#f2f0ea',
        muted: '#a1a1aa',
        electric: '#e29d48',
        violet: '#7c98b3',
        cyanGlow: '#d97706',
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
};
