/**
 * Step Tracker - Pedometer integration
 * Handles step counting with expo-sensors
 */

import { Pedometer } from 'expo-sensors';
import { Platform } from 'react-native';

// Types
export interface StepData {
  steps: number;
  startDate: Date;
  endDate: Date;
}

export interface StepTrackerState {
  isAvailable: boolean;
  currentSteps: number;
  isPedometerAvailable: boolean;
}

// Check if pedometer is available
export const checkPedometerAvailability = async (): Promise<boolean> => {
  try {
    const isAvailable = await Pedometer.isAvailableAsync();
    return isAvailable;
  } catch (error) {
    console.error('Error checking pedometer availability:', error);
    return false;
  }
};

// Get steps for a date range
export const getStepCount = async (
  startDate: Date,
  endDate: Date
): Promise<number> => {
  try {
    const result = await Pedometer.getStepCountAsync(startDate, endDate);
    return result.steps;
  } catch (error) {
    console.error('Error getting step count:', error);
    return 0;
  }
};

// Get today's steps
export const getTodaySteps = async (): Promise<number> => {
  const now = new Date();
  const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  return getStepCount(startOfDay, now);
};

// Get steps for the past week
export const getWeeklySteps = async (): Promise<StepData[]> => {
  const weekData: StepData[] = [];
  const now = new Date();

  for (let i = 6; i >= 0; i--) {
    const startDate = new Date(now);
    startDate.setDate(now.getDate() - i);
    startDate.setHours(0, 0, 0, 0);

    const endDate = new Date(startDate);
    endDate.setHours(23, 59, 59, 999);

    const steps = await getStepCount(startDate, endDate);
    weekData.push({ steps, startDate, endDate });
  }

  return weekData;
};

// Subscribe to step updates
export const subscribeToSteps = (
  callback: (result: { steps: number }) => void
): (() => void) => {
  const subscription = Pedometer.watchStepCount(callback);
  return () => subscription.remove();
};

// Calculate XP from steps
export const calculateXPFromSteps = (steps: number): number => {
  // 1 XP per 100 steps
  const baseXP = Math.floor(steps / 100);
  
  // Bonus XP for hitting daily goals
  let bonusXP = 0;
  if (steps >= 10000) {
    bonusXP = 100; // 10k steps bonus
  } else if (steps >= 5000) {
    bonusXP = 50; // 5k steps bonus
  } else if (steps >= 2500) {
    bonusXP = 25; // 2.5k steps bonus
  }

  return baseXP + bonusXP;
};

// Calculate encounter chance based on steps
export const calculateEncounterChance = (stepsSinceLastEncounter: number): number => {
  // Base chance starts at 0 and increases with steps
  // Every 500 steps adds 5% chance, capped at 50%
  const chance = Math.min((stepsSinceLastEncounter / 500) * 0.05, 0.5);
  return chance;
};

// Check if encounter should trigger
export const shouldTriggerEncounter = (stepsSinceLastEncounter: number): boolean => {
  const chance = calculateEncounterChance(stepsSinceLastEncounter);
  return Math.random() < chance;
};

// Validate step count (basic anti-cheat)
export const validateSteps = (
  steps: number,
  timeElapsedMinutes: number
): { valid: boolean; reason?: string } => {
  // Maximum reasonable steps per minute (running = ~180 steps/min)
  const MAX_STEPS_PER_MINUTE = 200;
  
  // Check if steps exceed maximum possible
  const maxPossibleSteps = timeElapsedMinutes * MAX_STEPS_PER_MINUTE;
  
  if (steps > maxPossibleSteps) {
    return {
      valid: false,
      reason: `Steps exceed maximum possible (${maxPossibleSteps}) for time elapsed`,
    };
  }

  // Daily cap (50,000 steps)
  const DAILY_CAP = 50000;
  if (steps > DAILY_CAP) {
    return {
      valid: false,
      reason: `Steps exceed daily cap of ${DAILY_CAP}`,
    };
  }

  return { valid: true };
};

// Format step count for display
export const formatSteps = (steps: number): string => {
  if (steps >= 10000) {
    return `${(steps / 1000).toFixed(1)}k`;
  }
  return steps.toLocaleString();
};

// Get step goal progress
export const getGoalProgress = (
  steps: number,
  goal: number = 10000
): { progress: number; remaining: number; completed: boolean } => {
  const progress = Math.min(steps / goal, 1);
  const remaining = Math.max(goal - steps, 0);
  const completed = steps >= goal;
  
  return { progress, remaining, completed };
};

export default {
  checkPedometerAvailability,
  getStepCount,
  getTodaySteps,
  getWeeklySteps,
  subscribeToSteps,
  calculateXPFromSteps,
  calculateEncounterChance,
  shouldTriggerEncounter,
  validateSteps,
  formatSteps,
  getGoalProgress,
};

