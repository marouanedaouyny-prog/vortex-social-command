/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'neon-cyan': '#00f5ff',
        'neon-pink': '#ff006e',
        'neon-yellow': '#ffbe0b',
        'neon-green': '#06d6a0',
        'neon-purple': '#8338ec',
        'dark-base': '#020408',
        'dark-card': '#0a0f1a',
        'dark-border': '#0d1f3c',
      },
      fontFamily: {
        orbitron: ['Orbitron', 'sans-serif'],
        rajdhani: ['Rajdhani', 'sans-serif'],
        spaceMono: ['Space Mono', 'monospace'],
      },
    },
  },
  plugins: [],
}
