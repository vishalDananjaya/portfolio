/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: '#000000',
        lime: {
          DEFAULT: '#A3D245',
          hover: '#b4e05a',
          dim: 'rgba(163, 210, 69, 0.14)',
        },
        card: '#1E1E1E',
        admin: {
          bg: '#0E0E0E',
          sidebar: '#141414',
          surface: '#161616',
          elevated: '#1A1A1A',
          border: '#262626',
        },
        bento: {
          red: '#CF0F0F',
          gold: '#D2BD45',
          light: '#D9D9D9',
          frame: '#F3F3E9',
        },
        muted: '#A1A1AA',
      },
      fontFamily: {
        sans: ['var(--font-primary)', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      borderRadius: {
        bento: '20px',
        pill: '10px',
      },
    },
  },
  plugins: [],
}
