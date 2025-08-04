import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        ios: {
          bg: '#0a0a0c',
          card: '#1e1e22',
          accent: '#34d399',
          text: '#f4f4f5'
        }
      },
      boxShadow: {
        glow: '0 0 30px rgba(255,255,255,0.1)',
      },
      borderRadius: {
        ios: '1.25rem',
      },
      backdropBlur: {
        glass: '24px',
      },
      animation: {
        fadeIn: 'fadeIn 0.4s ease-out both',
        scaleIn: 'scaleIn 0.3s ease-out both',
        gradientPulse: 'gradientPulse 8s ease infinite',
      },
      keyframes: {
        fadeIn: {
          from: { opacity: '0', transform: 'scale(0.95)' },
          to: { opacity: '1', transform: 'scale(1)' },
        },
        scaleIn: {
          from: { opacity: '0', transform: 'scale(0.92)' },
          to: { opacity: '1', transform: 'scale(1)' },
        },
        gradientPulse: {
          '0%': { backgroundPosition: '50% 50%' },
          '50%': { backgroundPosition: '60% 40%' },
          '100%': { backgroundPosition: '50% 50%' },
        }
      }
    }
  },
  plugins: [],
}

export default config
