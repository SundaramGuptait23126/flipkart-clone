/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        flipkart: '#2874f0',
        flipkartDark: '#1a5aca',
      }
    },
  },
  plugins: [],
}
