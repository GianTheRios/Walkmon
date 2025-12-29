/**
 * Haptics - Tactile feedback for Y2K feel
 */

import * as Haptics from 'expo-haptics';
import { Platform } from 'react-native';

// Check if haptics are available
const isHapticsAvailable = Platform.OS !== 'web';

/**
 * Light tap feedback - for button presses
 */
export const lightTap = () => {
  if (isHapticsAvailable) {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  }
};

/**
 * Medium tap feedback - for selections
 */
export const mediumTap = () => {
  if (isHapticsAvailable) {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
  }
};

/**
 * Heavy tap feedback - for important actions
 */
export const heavyTap = () => {
  if (isHapticsAvailable) {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
  }
};

/**
 * Success feedback - for positive outcomes
 */
export const success = () => {
  if (isHapticsAvailable) {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  }
};

/**
 * Warning feedback - for caution needed
 */
export const warning = () => {
  if (isHapticsAvailable) {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
  }
};

/**
 * Error feedback - for failures
 */
export const error = () => {
  if (isHapticsAvailable) {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
  }
};

/**
 * Selection changed feedback
 */
export const selection = () => {
  if (isHapticsAvailable) {
    Haptics.selectionAsync();
  }
};

/**
 * Level up celebration - multiple taps
 */
export const levelUp = async () => {
  if (!isHapticsAvailable) return;
  
  for (let i = 0; i < 3; i++) {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
    await new Promise(resolve => setTimeout(resolve, 100));
  }
  await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
};

/**
 * Encounter alert - dramatic feedback
 */
export const encounter = async () => {
  if (!isHapticsAvailable) return;
  
  await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
  await new Promise(resolve => setTimeout(resolve, 50));
  await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
};

/**
 * Battle hit feedback
 */
export const battleHit = () => {
  if (isHapticsAvailable) {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
  }
};

export default {
  lightTap,
  mediumTap,
  heavyTap,
  success,
  warning,
  error,
  selection,
  levelUp,
  encounter,
  battleHit,
};

