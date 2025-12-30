/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'cine-red': '#B91C1C', // Màu đỏ nút bấm
        'cine-dark': '#1a0505', // Màu nền tối
        'seat-available': '#ffffff',
        'seat-selecting': '#4ade80', // Green
        'seat-sold': '#9ca3af', // Gray
        'seat-vip': '#facc15', // Yellow
        'seat-couple': '#06b6d4', // Blue
      },
    },
  },
  plugins: [],
}