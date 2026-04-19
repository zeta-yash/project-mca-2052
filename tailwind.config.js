/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        vt: ['"VT323"', 'monospace'],
        mono: ['"Share Tech Mono"', 'monospace'],
        code: ['"Courier Prime"', 'monospace'],
      },
      colors: {
        green: {
          neon: '#39ff14',
          dim: '#1a5c0a',
          dark: '#071203',
          deep: '#020d02',
          mid: '#22cc0a',
        },
        terminal: {
          bg: '#010801',
          bg2: '#020d02',
          border: '#0d2a08',
        },
        red: { neon: '#ff2a00' },
        amber: { neon: '#ffaa00' },
      },
      animation: {
        blink: 'blink 1s step-end infinite',
        flash: 'flash 0.3s ease',
        errflash: 'errflash 0.4s ease',
        'compile-flash': 'compileFlash 0.6s ease',
        'slide-in': 'slideIn 0.25s ease',
      },
      keyframes: {
        blink: { '0%,100%': { opacity: '1' }, '50%': { opacity: '0' } },
        flash: { '0%': { background: 'rgba(57,255,20,0.35)' }, '100%': { background: 'rgba(57,255,20,0.06)' } },
        errflash: { '0%,50%': { borderColor: '#ff2a00', background: 'rgba(255,42,0,0.2)' }, '100%': { borderColor: '#1a5c0a', background: 'transparent' } },
        compileFlash: { '0%': { opacity: '0.2', color: '#ffaa00' }, '60%': { opacity: '1', color: '#ffaa00' }, '100%': { opacity: '1' } },
        slideIn: { from: { opacity: '0', transform: 'translateY(-12px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
      },
    },
  },
  plugins: [],
}
