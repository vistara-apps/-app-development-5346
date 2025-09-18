/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f0f4ff',
          100: '#e0e7ff', 
          500: '#6366f1',
          600: '#4f46e5',
          700: '#4338ca'
        },
        accent: {
          50: '#fef7ed',
          100: '#fef3e2',
          500: '#f97316',
          600: '#ea580c'
        },
        surface: '#ffffff',
        bg: '#fafafa',
        text: {
          primary: '#1f2937',
          secondary: '#6b7280'
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif']
      },
      spacing: {
        xs: '4px',
        sm: '8px',
        md: '12px',
        lg: '20px',
        xl: '32px'
      },
      borderRadius: {
        sm: '6px',
        md: '10px',
        lg: '16px'
      },
      boxShadow: {
        card: '0 4px 12px rgba(31, 41, 55, 0.08)',
        modal: '0 12px 32px rgba(31, 41, 55, 0.12)'
      }
    },
  },
  plugins: [],
}