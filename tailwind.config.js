/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        // Design 1 - Institutional
        serifDisplay: ['"Source Serif 4"', 'Georgia', 'serif'],
        sansBody: ['Inter', 'system-ui', 'sans-serif'],
        // Design 2 - Editorial
        archivo: ['Archivo', 'system-ui', 'sans-serif'],
        mono: ['"Space Mono"', 'ui-monospace', 'monospace'],
        // Design 3 - Human
        jakarta: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        fraunces: ['Fraunces', 'Georgia', 'serif'],
      },
      colors: {
        // Design 1
        navy: {
          950: '#0a1424',
          900: '#0f1e34',
          800: '#16294a',
          700: '#1e3a63',
        },
        slate1: '#334155',
        steel: '#7f9bc1',
        // Design 3
        sage: {
          50: '#f4f7f2',
          100: '#e6ece1',
          200: '#cdd9c4',
          400: '#8ba579',
          600: '#5c7a4b',
          700: '#47613a',
          900: '#2c3d24',
        },
        clay: '#c9885f',
        warmneutral: '#f7f3ec',
      },
      keyframes: {
        reveal: {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        marqueeSlide: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        reveal: 'reveal 0.7s ease-out both',
        marquee: 'marqueeSlide 30s linear infinite',
      },
    },
  },
  plugins: [],
}
