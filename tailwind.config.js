/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class', // Importante para el botón de cambio de tema
  theme: {
    extend: {
      colors: {
        // Tu paleta personalizada "Dark AI"
        dark: {
          900: '#0a0118', // Fondo principal (casi negro/violeta)
          800: '#130524', // Fondo tarjetas
          700: '#240d42', // Bordes y elementos
        },
        primary: {
          DEFAULT: '#8b5cf6', // Violeta principal
          glow: '#a78bfa',    // Brillo
          dark: '#6d28d9',    // Violeta oscuro
        },
        accent: {
          cyan: '#22d3ee',    // Un toque de cian para contraste tecnológico
        }
      },
      animation: {
        'pulse-slow': 'pulse 6s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 3s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      }
    },
  },
  plugins: [],
}