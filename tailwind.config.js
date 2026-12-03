export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        ink: { DEFAULT: '#14201D', soft: '#43544F' },
        paper: '#EDF0EA',
        pine: { DEFAULT: '#2F5D50', deep: '#1E3B33' },
        volt: '#F5C518',
        night: { DEFAULT: '#0E1513', raised: '#16211E', line: '#26352F' },
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', 'system-ui', 'sans-serif'],
        sans: ['"Instrument Sans"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
