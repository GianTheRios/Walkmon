/**
 * Y2K Design System - Spacing Scale
 * Consistent spacing for that chunky Y2K aesthetic
 */

export const spacing = {
  // Base spacing scale (in pixels)
  xxs: 2,
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
  xxxl: 48,

  // Component-specific spacing
  buttonPadding: {
    horizontal: 20,
    vertical: 12,
  },

  cardPadding: {
    horizontal: 16,
    vertical: 12,
  },

  windowPadding: {
    horizontal: 8,
    vertical: 8,
  },

  // Screen padding
  screen: {
    horizontal: 16,
    vertical: 24,
  },

  // Border radius
  radius: {
    sm: 4,
    md: 8,
    lg: 12,
    xl: 16,
    round: 9999,
  },

  // Border widths
  border: {
    thin: 1,
    medium: 2,
    thick: 3,
    chunky: 4,
  },
} as const;

export type SpacingToken = typeof spacing;
export default spacing;

