import type { Config } from 'tailwindcss';

/**
 * Material UI 기반 Tailwind Color Theme
 * Figma: Material UI for Figma - Colors Styles (light)
 */
const config: Config = {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#1976D2',
          main: '#1976D2',
          light: '#42A5F5',
          dark: '#1565C0',
          contrast: '#FFFFFF',
        },
        secondary: {
          DEFAULT: '#9C27B0',
          main: '#9C27B0',
          light: '#BA68C8',
          dark: '#7B1FA2',
          contrast: '#FFFFFF',
        },
        error: {
          DEFAULT: '#D32F2F',
          main: '#D32F2F',
          light: '#EF5350',
          dark: '#C62828',
          contrast: '#FFFFFF',
        },
        warning: {
          DEFAULT: '#ED6C02',
          main: '#ED6C02',
          light: '#FF9800',
          dark: '#E65100',
          contrast: '#FFFFFF',
        },
        info: {
          DEFAULT: '#0288D1',
          main: '#0288D1',
          light: '#03A9F4',
          dark: '#01579B',
          contrast: '#FFFFFF',
        },
        success: {
          DEFAULT: '#2E7D32',
          main: '#2E7D32',
          light: '#4CAF50',
          dark: '#1B5E20',
          contrast: '#FFFFFF',
        },
        grey: {
          50: '#FAFAFA',
          100: '#F5F5F5',
          200: '#EEEEEE',
          300: '#E0E0E0',
          400: '#BDBDBD',
          500: '#9E9E9E',
          600: '#757575',
          700: '#616161',
          800: '#424242',
          900: '#212121',
        },
        action: {
          hover: 'rgba(0, 0, 0, 0.04)',
          selected: 'rgba(0, 0, 0, 0.08)',
          disabled: 'rgba(0, 0, 0, 0.26)',
          'disabled-bg': 'rgba(0, 0, 0, 0.12)',
        },
        text: {
          primary: 'rgba(0, 0, 0, 0.87)',
          secondary: 'rgba(0, 0, 0, 0.6)',
          disabled: 'rgba(0, 0, 0, 0.38)',
        },
        background: {
          DEFAULT: '#FFFFFF',
          paper: '#FFFFFF',
        },
        divider: 'rgba(0, 0, 0, 0.12)',
      },
    },
  },
  plugins: [],
};

export default config;
