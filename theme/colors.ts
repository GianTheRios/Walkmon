/**
 * Y2K Design System - Color Palette
 * Inspired by early 2000s virtual pet games and Tamagotchi interfaces
 */

export const colors = {
  // Sky colors for backgrounds
  sky: {
    light: '#6BC5E8',
    medium: '#4BA8D1',
    dark: '#1E56A0',
  },

  // Chrome/window colors
  chrome: {
    silver: '#C0C0C0',
    darkSilver: '#A0A0A0',
    highlight: '#FFFFFF',
    shadow: '#808080',
  },

  // Accent colors
  accent: {
    orange: '#FF9B50',
    orangeLight: '#FFB86B',
    pink: '#FFB5B5',
    pinkLight: '#FFCECE',
    teal: '#4ECDC4',
    tealLight: '#7EDDD6',
    green: '#7CB342',
    greenLight: '#9CCF63',
    purple: '#B39DDB',
    purpleLight: '#D1C4E9',
  },

  // Beast type colors
  types: {
    fire: '#FF6B35',
    water: '#4ECDC4',
    nature: '#7CB342',
    electric: '#FFD93D',
    shadow: '#6C5B7B',
    light: '#FFF8E1',
  },

  // UI colors
  ui: {
    white: '#FFFFFF',
    black: '#1A1A2E',
    darkBlue: '#16213E',
    error: '#FF6B6B',
    success: '#7CB342',
    warning: '#FFD93D',
  },

  // Gradients (for LinearGradient component)
  gradients: {
    sky: ['#6BC5E8', '#4BA8D1', '#1E56A0'],
    sunset: ['#FF9B50', '#FFB5B5', '#6BC5E8'],
    night: ['#1A1A2E', '#16213E', '#0F3460'],
    fire: ['#FF6B35', '#FF9B50', '#FFD93D'],
    water: ['#4ECDC4', '#6BC5E8', '#4BA8D1'],
    nature: ['#7CB342', '#9CCF63', '#C8E6C9'],
  },
} as const;

export type ColorToken = typeof colors;
export default colors;

