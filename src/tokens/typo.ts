/**
 * Typography Tokens
 * Figma: chip.label
 */

export const typo = {
  chipLabel: {
    fontFamily: "Roboto",
    fontWeight: 400,
    fontSize: "13px",
    lineHeight: "18px",
    letterSpacing: "0.16px",
    paragraphSpacing: "0",
    paragraphIndent: "0",
    textCase: "none",
    textDecoration: "none",
  },
} as const;

export type TypoToken = typeof typo;
