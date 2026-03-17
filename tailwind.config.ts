import type { Config } from 'tailwindcss';
import { color } from './src/tokens/color';

/**
 * color.ts 토큰을 Tailwind theme에 매핑
 * contrastText → contrast, disabledBackground → disabled-bg, default → DEFAULT
 */
const tailwindColors = {
  primary: {
    DEFAULT: color.primary.main,
    main: color.primary.main,
    light: color.primary.light,
    dark: color.primary.dark,
    contrast: color.primary.contrastText,
  },
  secondary: {
    DEFAULT: color.secondary.main,
    main: color.secondary.main,
    light: color.secondary.light,
    dark: color.secondary.dark,
    contrast: color.secondary.contrastText,
  },
  error: {
    DEFAULT: color.error.main,
    main: color.error.main,
    light: color.error.light,
    dark: color.error.dark,
    contrast: color.error.contrastText,
  },
  warning: {
    DEFAULT: color.warning.main,
    main: color.warning.main,
    light: color.warning.light,
    dark: color.warning.dark,
    contrast: color.warning.contrastText,
  },
  info: {
    DEFAULT: color.info.main,
    main: color.info.main,
    light: color.info.light,
    dark: color.info.dark,
    contrast: color.info.contrastText,
  },
  success: {
    DEFAULT: color.success.main,
    main: color.success.main,
    light: color.success.light,
    dark: color.success.dark,
    contrast: color.success.contrastText,
  },
  grey: color.grey,
  action: {
    hover: color.action.hover,
    selected: color.action.selected,
    disabled: color.action.disabled,
    'disabled-bg': color.action.disabledBackground,
  },
  text: color.text,
  background: {
    DEFAULT: color.background.default,
    paper: color.background.paper,
  },
  divider: color.divider,
  black: color.common.black,
  white: color.common.white,
};

const config: Config = {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: tailwindColors,
    },
  },
  plugins: [],
};

export default config;
