/** @type {import('tailwindcss').Config} */
export default {
    content: [
      "./index.html",
      "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
      extend: {
        fontFamily: {
          // This sets Poppins as the primary sans font
          sans: ['Poppins', 'sans-serif'],
        },
        colors: {
          primary: '#00BA51',   // Mealmint Green
          secondary: '#FF3D00', // Mealmint Orange/Red
          tertiary: '#0A0A0A',  // Deep Black
        }
      },
    },
    plugins: [],
  }