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
        primary: {
          DEFAULT: '#16a34a',
          dark: '#059669',
          light: '#22c55e',
        },
        secondary: {
          DEFAULT: '#0f766e',
          dark: '#0d9488',
        },
        accent: {
          DEFAULT: '#fbbf24',
          dark: '#f59e0b',
        },
        dark: '#1f2937',
        light: '#f9fafb',
      },
      fontFamily: {
        poppins: ['Poppins', 'sans-serif'],
        opensans: ['Open Sans', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
export default config
