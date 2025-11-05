import type { Config } from 'tailwindcss';
import defaultTheme from 'tailwindcss/defaultTheme';

const config: Config = {
  darkMode: 'class',
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}'
  ],
  theme: {
    extend: {
      colors: {
        primary: '#232F3E',
        accent: '#FF9900'
      },
      fontFamily: {
        sans: ['Inter', ...defaultTheme.fontFamily.sans]
      },
      boxShadow: {
        'aws': '0 20px 45px -20px rgba(35, 47, 62, 0.45)'
      },
      borderRadius: {
        '2xl': '1rem'
      }
    }
  },
  plugins: [require('@tailwindcss/typography')]
};

export default config;
