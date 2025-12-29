/**
 * Y2K Design System - Animation Presets
 * Bouncy, playful animations for that retro feel
 */

import { Easing } from 'react-native-reanimated';

export const animations = {
  // Duration presets (in ms)
  duration: {
    instant: 100,
    fast: 200,
    normal: 300,
    slow: 500,
    verySlow: 800,
  },

  // Spring configs for react-native-reanimated
  spring: {
    // Bouncy - for buttons, cards popping in
    bouncy: {
      damping: 10,
      stiffness: 150,
      mass: 0.5,
    },
    // Gentle - for idle animations
    gentle: {
      damping: 15,
      stiffness: 100,
      mass: 1,
    },
    // Snappy - for quick responses
    snappy: {
      damping: 20,
      stiffness: 300,
      mass: 0.5,
    },
    // Wobbly - for level up effects
    wobbly: {
      damping: 8,
      stiffness: 180,
      mass: 0.8,
    },
  },

  // Easing curves
  easing: {
    // Y2K "swoosh" effect
    swoosh: Easing.bezier(0.25, 0.46, 0.45, 0.94),
    // Bounce out
    bounceOut: Easing.bezier(0.34, 1.56, 0.64, 1),
    // Smooth
    smooth: Easing.bezier(0.4, 0, 0.2, 1),
  },

  // Preset animation values
  idle: {
    bobAmount: 8, // pixels to bob up and down
    bobDuration: 2000, // ms for one bob cycle
    blinkInterval: 4000, // ms between blinks
    blinkDuration: 150, // ms for blink animation
  },

  // Button press depth
  buttonPress: {
    depth: 4, // pixels to move down
    duration: 100,
  },

  // Encounter flash
  encounter: {
    flashDuration: 300,
    slideInDuration: 500,
  },
} as const;

export type AnimationToken = typeof animations;
export default animations;

