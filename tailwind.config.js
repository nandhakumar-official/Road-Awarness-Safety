/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: [
          '"Space Grotesk"',
          '"DM Sans"',
          '"Noto Sans Tamil"',
          '"Noto Sans Devanagari"',
          '"Noto Sans Malayalam"',
          '"Noto Sans Kannada"',
          '"Noto Sans Telugu"',
          'system-ui',
          'sans-serif',
        ],
        sans: [
          '"DM Sans"',
          '"Noto Sans Tamil"',
          '"Noto Sans Devanagari"',
          '"Noto Sans Malayalam"',
          '"Noto Sans Kannada"',
          '"Noto Sans Telugu"',
          'system-ui',
          'sans-serif',
        ],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
};
