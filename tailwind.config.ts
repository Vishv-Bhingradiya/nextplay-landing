import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'dark': '#0a0e27',
        'dark-lighter': '#1a1f3a',
        'neon-pink': '#f967fb',
        'neon-purple': '#6958d5',
        'neon-blue': '#00d9ff',
        'neon-green': '#53bc28',
        'accent-pink': '#ff008a',
        'accent-blue': '#60aed5',
      },
      boxShadow: {
        'glow-pink': '0 0 20px rgba(249, 103, 251, 0.5), 0 0 40px rgba(249, 103, 251, 0.25)',
        'glow-purple': '0 0 20px rgba(105, 88, 213, 0.5), 0 0 40px rgba(105, 88, 213, 0.25)',
        'glow-blue': '0 0 20px rgba(0, 217, 255, 0.5), 0 0 40px rgba(0, 217, 255, 0.25)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 3s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        'pulse-glow': {
          '0%, 100%': { boxShadow: '0 0 20px rgba(249, 103, 251, 0.5)' },
          '50%': { boxShadow: '0 0 40px rgba(249, 103, 251, 0.8)' },
        },
      },
    },
  },
  plugins: [],
}
export default config
