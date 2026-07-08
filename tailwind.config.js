/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        twilight: '#1e112a',
        magenta: '#3d0c2f',
        blush: '#fbcfe8',
      },
      fontFamily: {
        script: ['"Great Vibes"', 'cursive'],
        display: ['"Playfair Display"', 'serif'],
        sans: ['"Poppins"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        gradientShift: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 20px 4px rgba(251,207,232,0.35)' },
          '50%': { boxShadow: '0 0 45px 12px rgba(236,72,153,0.45)' },
        },
        floatY: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-15px)' },
        },
        rippleOut: {
          '0%': { transform: 'scale(0.6)', opacity: '0.9' },
          '100%': { transform: 'scale(2.2)', opacity: '0' },
        },
        riseWish: {
          '0%': { transform: 'translateY(0) scale(1)', opacity: '1' },
          '100%': { transform: 'translateY(-120vh) scale(0.4)', opacity: '0' },
        },
        waveform: {
          '0%, 100%': { transform: 'scaleY(0.3)' },
          '50%': { transform: 'scaleY(1)' },
        },
        petalBurst: {
          '0%': { transform: 'translate(0, 0) scale(1)', opacity: '1' },
          '100%': { transform: 'translate(var(--tx), var(--ty)) scale(0.2)', opacity: '0' },
        },
        flapOpen: {
          '0%': { transform: 'rotateX(0deg)' },
          '100%': { transform: 'rotateX(180deg)' },
        },
      },
      animation: {
        gradientShift: 'gradientShift 18s ease infinite',
        pulseGlow: 'pulseGlow 2.4s ease-in-out infinite',
        floatY: 'floatY 4s ease-in-out infinite',
        rippleOut: 'rippleOut 1.1s ease-out forwards',
        riseWish: 'riseWish 4.5s ease-in forwards',
        waveform: 'waveform 0.9s ease-in-out infinite',
        petalBurst: 'petalBurst 1s ease-out forwards',
        flapOpen: 'flapOpen 0.9s ease-in-out forwards',
      },
    },
  },
  plugins: [],
}
