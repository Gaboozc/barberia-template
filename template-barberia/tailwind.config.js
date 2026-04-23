/** @type {import('tailwindcss').Config} */
// Configuración de Tailwind CSS para el template de barbería
export default {
  // Escanear todos los archivos de componentes y páginas
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      // Colores personalizados del tema de barbería
      colors: {
        gold: {
          300: '#e8d5a3',
          400: '#d4b96a',
          500: '#c9a84c',
          600: '#a8873a',
          700: '#8a6d2c',
        },
        carbon: {
          800: '#1a1a1a',
          900: '#111111',
          950: '#0d0d0d',
        },
        cream: '#f5f0e8',
        burgundy: '#8b1a1a',
      },
      // Fuentes personalizadas
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        body: ['Barlow', 'sans-serif'],
      },
      // Altura de línea personalizada para display
      lineHeight: {
        tight: '1.1',
      },
    },
  },
  plugins: [],
}
