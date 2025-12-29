/**
 * Y2K Design System - Typography
 * Chunky pixel fonts for that retro virtual pet feel
 */

export const fonts = {
  // Font families (loaded via expo-google-fonts in _layout.tsx)
  families: {
    pixel: 'PressStart2P_400Regular',
    pixelAlt: 'VT323_400Regular',
    body: 'Nunito_400Regular',
    bodyBold: 'Nunito_700Bold',
    bodySemiBold: 'Nunito_600SemiBold',
  } as const,

  // Font sizes
  sizes: {
    xs: 8,
    sm: 10,
    md: 12,
    lg: 14,
    xl: 16,
    xxl: 20,
    title: 24,
    hero: 32,
  },

  // Line heights
  lineHeights: {
    tight: 1.2,
    normal: 1.5,
    relaxed: 1.75,
  },
} as const;

export type FontToken = typeof fonts;
export default fonts;

