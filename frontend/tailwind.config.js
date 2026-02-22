/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}", // Escanea todos los archivos en src
  ],
  theme: {
    extend: {
      colors: {
        // Puedes definir colores institucionales de la ESFOT aquí
        "primary-blue": "#1e40af", 
      }
    },
  },
  plugins: [],
}