/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        nsut: {
          red: '#c8102e',
          darkred: '#8b0000',
          lightred: '#ff3b5c',
          maroon: '#5c0011',
        },
        dark: {
          bg: '#090b10',
          surface: '#121620',
          panel: 'rgba(18, 22, 32, 0.75)',
          border: 'rgba(200, 16, 46, 0.25)',
        },
        light: {
          bg: '#f5f7fa',
          surface: '#ffffff',
          panel: 'rgba(255, 255, 255, 0.85)',
          border: 'rgba(200, 16, 46, 0.2)',
        },
        hud: {
          cyan: '#00f0ff',
          blue: '#29b6f6',
          green: '#00e676',
          amber: '#ffb300',
          orange: '#ff4500',
          magenta: '#ff007f'
        }
      },
      boxShadow: {
        'hud-cyan': '0 0 20px rgba(0, 240, 255, 0.35)',
        'hud-red': '0 0 20px rgba(200, 16, 46, 0.35)',
        'hud-green': '0 0 20px rgba(0, 230, 118, 0.35)',
        'hud-amber': '0 0 20px rgba(255, 179, 0, 0.35)',
        'glass-dark': '0 8px 32px 0 rgba(0, 0, 0, 0.5)',
        'glass-light': '0 8px 32px 0 rgba(31, 38, 135, 0.07)',
      },
      fontFamily: {
        mono: ['JetBrains Mono', 'Fira Code', 'Courier New', 'monospace'],
        sans: ['Outfit', 'Inter', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        pulseGlow: {
          '0%, 100%': { opacity: '0.4', filter: 'drop-shadow(0 0 5px rgba(0,240,255,0.4))' },
          '50%': { opacity: '1', filter: 'drop-shadow(0 0 15px rgba(0,240,255,0.9))' },
        },
        scanline: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(1000%)' }
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-6px)' }
        }
      },
      animation: {
        'pulse-glow': 'pulseGlow 2s infinite ease-in-out',
        'scanline': 'scanline 8s linear infinite',
        'float-slow': 'floatSlow 4s ease-in-out infinite',
      }
    },
  },
  plugins: [],
}
