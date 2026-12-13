/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        background: {
          primary: '#050505',
          secondary: '#121212',
          accent: '#1E1E1E'
        },
        text: {
          primary: '#FFFFFF',
          secondary: '#AAAAAA',
          accent: '#61DAFB'
        },
        accent: {
          blue: '#61DAFB',
          purple: '#8B5CF6',
          green: '#10B981',
          red: '#EF4444'
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        mono: ['Fira Code', 'monospace']
      },
      animation: {
        'spin-slow': 'spin 3s linear infinite',
      }
    },
  },
  plugins: [],
};