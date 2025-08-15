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
          DEFAULT: '#0067ff',
          bg: '#eaecf2',
        },
        text: {
          DEFAULT: '#3a3a3a',
          light: '#666666',
        },
        white: '#ffffff',
        accent: {
          DEFAULT: '#0067ff',
          light: '#e6f2ff',
        },
      },
      fontFamily: {
        inter: ['Inter', 'Arial', 'sans-serif'],
      },
      fontSize: {
        xs: ['10px', '1.2'],
        sm: ['12px', '1.25'],
        base: ['14px', '1.25'],
        lg: ['16px', '1.25'],
        xl: ['18px', '1.25'],
        '2xl': ['20px', '1.2'],
        '3xl': ['24px', '1.15'],
        '4xl': ['28px', '1.1'],
        '5xl': ['32px', '1.1'],
        '6xl': ['40px', '1.1'],
        '7xl': ['44px', '1.1'],
      },
      screens: {
        xs: '360px',
        sm: '480px',
        md: '720px',
        lg: '960px',
        xl: '1200px',
        '2xl': '1640px',
      },
      borderRadius: {
        xl: '12px',
        '2xl': '16px',
        '3xl': '20px',
      },
      zIndex: {
        '990': '990',
        '8500': '8500',
        '9000': '9000',
      },
    },
  },
  plugins: [],
};

export default config;
