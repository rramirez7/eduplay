import type { Config } from 'tailwindcss';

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
          50: '#F3EFFF',
          100: '#E8DDFF',
          200: '#D1BBFF',
          300: '#BA9AFF',
          400: '#A378FF',
          500: '#8C56FF',
          600: '#7A3FFF',
          700: '#6C5CE7',
          800: '#5A4DB8',
          900: '#484389',
          main: '#6C5CE7',
        },
        secondary: {
          50: '#E0FBF3',
          100: '#C0F7E8',
          200: '#90F0D5',
          300: '#60E8C2',
          400: '#30E0AF',
          500: '#00D99C',
          600: '#00B894',
          main: '#00B894',
        },
        accent: {
          50: '#FFFAED',
          100: '#FFF5DB',
          200: '#FFECB7',
          300: '#FFE293',
          400: '#FFD96F',
          500: '#FDD047',
          600: '#FDCB6E',
          main: '#FDCB6E',
        },
        surface: {
          50: '#FFFFFF',
          100: '#FAFBFC',
          200: '#F8F9FA',
          300: '#F0F2F5',
          400: '#E8EAED',
          500: '#DDE1E6',
          600: '#CDD2DC',
          main: '#F8F9FA',
        },
      },
      fontFamily: {
        sans: ['Nunito', 'system-ui', 'sans-serif'],
      },
      animation: {
        'bounce-in': 'bounceIn 0.6s cubic-bezier(0.36, 0, 0.66, -0.56)',
        'slide-up': 'slideUp 0.4s ease-out',
        'fade-in': 'fadeIn 0.3s ease-in',
        'wiggle': 'wiggle 0.3s ease-in-out',
      },
      keyframes: {
        bounceIn: {
          '0%': { opacity: '0', transform: 'scale(0.3)' },
          '50%': { opacity: '1' },
          '100%': { transform: 'scale(1)' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        wiggle: {
          '0%, 100%': { transform: 'rotate(-1deg)' },
          '50%': { transform: 'rotate(1deg)' },
        },
      },
    },
  },
  plugins: [],
};
export default config;
