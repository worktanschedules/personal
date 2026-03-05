/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // 深色主题：背景与文字（AGENTS.md）
        background: '#0a0a0a',
        foreground: '#ffffff',
      },
    },
  },
  plugins: [],
}
