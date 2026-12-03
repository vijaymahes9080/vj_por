/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        void: '#04060d',
        obsidian: '#0a0f1d',
        glass: 'rgba(12, 18, 34, 0.72)',
        electric: '#38bdf8',
        violet: '#8b5cf6',
        cyanGlow: '#22d3ee',
      },
      fontFamily: {
        display: ['Outfit', 'system-ui', 'sans-serif'],
        sans: ['Space Grotesk', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
    },
  },
  plugins: [],
};
