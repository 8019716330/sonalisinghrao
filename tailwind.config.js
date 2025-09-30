module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        'sky-blue': '#87CEEB',
        'onion-pink': '#FFB6C1',
        'peach': '#FFDAB9',
        'mocha-green': '#A2C4B6',
      },
      animation: {
        'spin-slow': 'spin 3s linear infinite',
        'shimmer': 'shimmer 2s linear infinite',
        'drip': 'drip 1.5s ease-in-out infinite',
        'soft-blink': 'soft-blink 2s ease-in-out infinite',
        'soft-glow': 'soft-glow 2s ease-in-out infinite',
      },
      keyframes: {
        shimmer: {
          '0%': { 'background-position': '-200% 0' },
          '100%': { 'background-position': '200% 0' },
        },
        drip: {
          '0%, 100%': { transform: 'translateY(0)', opacity: '1' },
          '50%': { transform: 'translateY(20px)', opacity: '0.5' },
        },
        'soft-blink': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.7' },
        },
        'soft-glow': {
          '0%, 100%': { 
            opacity: '0.8',
            'box-shadow': 'inset 0 0 15px rgba(0,0,0,0.1)'
          },
          '50%': { 
            opacity: '1',
            'box-shadow': 'inset 0 0 20px rgba(0,0,0,0.15)'
          },
        },
      },
      boxShadow: {
        'depth': '0 0 25px rgba(135,206,235,0.5), inset 0 0 15px rgba(0,0,0,0.1), 0 2px 4px rgba(0,0,0,0.1)',
      }
    },
  },
  plugins: [],
}