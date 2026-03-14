/**
 * Material UI 기반 Color Tokens
 * Figma: Material UI for Figma - Colors Styles (light)
 * @see https://mui.com/material-ui/customization/palette/
 */

export const color = {
  /** Primary - 주요 UI 요소 */
  primary: {
    main: "#1976D2",
    light: "#42A5F5",
    dark: "#1565C0",
    contrastText: "#FFFFFF",
  },
  /** Secondary - 보조 UI 요소 */
  secondary: {
    main: "#9C27B0",
    light: "#BA68C8",
    dark: "#7B1FA2",
    contrastText: "#FFFFFF",
  },
  /** Error - 사용자 주의 필요 요소 */
  error: {
    main: "#D32F2F",
    light: "#EF5350",
    dark: "#C62828",
    contrastText: "#FFFFFF",
  },
  /** Warning - 위험/중요 메시지 */
  warning: {
    main: "#ED6C02",
    light: "#FF9800",
    dark: "#E65100",
    contrastText: "#FFFFFF",
  },
  /** Info - 중립 정보 하이라이트 */
  info: {
    main: "#0288D1",
    light: "#03A9F4",
    dark: "#01579B",
    contrastText: "#FFFFFF",
  },
  /** Success - 성공 완료 표시 */
  success: {
    main: "#2E7D32",
    light: "#4CAF50",
    dark: "#1B5E20",
    contrastText: "#FFFFFF",
  },
  /** Grey - 회색 스케일 */
  grey: {
    50: "#FAFAFA",
    100: "#F5F5F5",
    200: "#EEEEEE",
    300: "#E0E0E0",
    400: "#BDBDBD",
    500: "#9E9E9E",
    600: "#757575",
    700: "#616161",
    800: "#424242",
    900: "#212121",
  },
  /** Action - 상호작용 상태 */
  action: {
    hover: "rgba(0, 0, 0, 0.04)",
    selected: "rgba(0, 0, 0, 0.08)",
    disabled: "rgba(0, 0, 0, 0.26)",
    disabledBackground: "rgba(0, 0, 0, 0.12)",
  },
  /** Text - 텍스트 색상 */
  text: {
    primary: "rgba(0, 0, 0, 0.87)",
    secondary: "rgba(0, 0, 0, 0.6)",
    disabled: "rgba(0, 0, 0, 0.38)",
  },
  /** Background - 배경 */
  background: {
    default: "#FFFFFF",
    paper: "#FFFFFF",
  },
  /** Divider */
  divider: "rgba(0, 0, 0, 0.12)",
  /** Common */
  common: {
    black: "#000000",
    white: "#FFFFFF",
  },
} as const;

export type ColorToken = typeof color;
