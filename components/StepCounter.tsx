/**
 * StepCounter - Main step tracking display component
 * Shows today's steps with Y2K aesthetic
 */

import React, { useEffect, useState } from 'react';
import { View, StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import { Y2KProgressBar, PixelText, Y2KCard } from '@/components/ui';
import { colors, spacing, animations } from '@/theme';
import {
  checkPedometerAvailability,
  getTodaySteps,
  subscribeToSteps,
  formatSteps,
  getGoalProgress,
  calculateXPFromSteps,
} from '@/lib/stepTracker';
import { useStore } from '@/lib/store';

interface StepCounterProps {
  dailyGoal?: number;
  onStepsUpdated?: (steps: number) => void;
}

export const StepCounter: React.FC<StepCounterProps> = ({
  dailyGoal = 10000,
  onStepsUpdated,
}) => {
  const [steps, setSteps] = useState(0);
  const [isAvailable, setIsAvailable] = useState(true);
  const [lastSyncedSteps, setLastSyncedSteps] = useState(0);
  const { addSteps, syncSteps } = useStore();

  const pulseScale = useSharedValue(1);
  const stepsDisplay = useSharedValue(0);

  // Pulse animation when steps update
  const pulseStyle = useAnimatedStyle(() => ({
    transform: [{ scale: pulseScale.value }],
  }));

  useEffect(() => {
    let subscription: (() => void) | null = null;

    const initialize = async () => {
      // Check availability
      const available = await checkPedometerAvailability();
      setIsAvailable(available);

      if (available) {
        // Get initial step count
        const todaySteps = await getTodaySteps();
        setSteps(todaySteps);
        stepsDisplay.value = todaySteps;
        setLastSyncedSteps(todaySteps);

        // Subscribe to updates
        subscription = subscribeToSteps((result) => {
          setSteps((prev) => {
            const newSteps = prev + result.steps;
            
            // Pulse animation
            pulseScale.value = withSequence(
              withSpring(1.1, animations.spring.snappy),
              withSpring(1, animations.spring.gentle)
            );
            
            // Animate display
            stepsDisplay.value = withSpring(newSteps, animations.spring.bouncy);
            
            onStepsUpdated?.(newSteps);
            return newSteps;
          });
        });
      }
    };

    initialize();

    return () => {
      if (subscription) {
        subscription();
      }
    };
  }, []);

  // Sync steps periodically
  useEffect(() => {
    const syncInterval = setInterval(() => {
      if (steps > lastSyncedSteps) {
        const newSteps = steps - lastSyncedSteps;
        addSteps(newSteps);
        setLastSyncedSteps(steps);
      }
    }, 60000); // Sync every minute

    return () => clearInterval(syncInterval);
  }, [steps, lastSyncedSteps]);

  const { progress, remaining, completed } = getGoalProgress(steps, dailyGoal);
  const xpFromSteps = calculateXPFromSteps(steps);

  if (!isAvailable) {
    return (
      <Y2KCard variant="default" style={styles.container}>
        <PixelText size="xs" color={colors.ui.error} align="center">
          PEDOMETER NOT AVAILABLE
        </PixelText>
        <PixelText variant="body" size="sm" color={colors.ui.black} align="center" style={styles.hint}>
          Enable motion & fitness permissions in settings
        </PixelText>
      </Y2KCard>
    );
  }

  return (
    <Y2KCard variant="default" style={styles.container}>
      <View style={styles.header}>
        <PixelText size="xs" color={colors.ui.black}>
          TODAY'S STEPS
        </PixelText>
        {completed && (
          <View style={styles.goalBadge}>
            <PixelText size="xs" color={colors.ui.white}>
              GOAL!
            </PixelText>
          </View>
        )}
      </View>

      <Animated.View style={[styles.stepsContainer, pulseStyle]}>
        <PixelText size="hero" color={colors.sky.dark} align="center">
          {formatSteps(steps)}
        </PixelText>
      </Animated.View>

      <Y2KProgressBar
        value={steps}
        maxValue={dailyGoal}
        variant="steps"
        size="lg"
        style={styles.progressBar}
      />

      <View style={styles.stats}>
        <View style={styles.stat}>
          <PixelText size="xs" color={colors.chrome.shadow}>
            REMAINING
          </PixelText>
          <PixelText variant="body" size="lg" color={colors.ui.black}>
            {formatSteps(remaining)}
          </PixelText>
        </View>

        <View style={styles.statDivider} />

        <View style={styles.stat}>
          <PixelText size="xs" color={colors.chrome.shadow}>
            XP EARNED
          </PixelText>
          <PixelText variant="body" size="lg" color={colors.accent.teal}>
            +{xpFromSteps}
          </PixelText>
        </View>
      </View>
    </Y2KCard>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: spacing.lg,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  goalBadge: {
    backgroundColor: colors.accent.green,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xxs,
    borderRadius: spacing.radius.sm,
  },
  stepsContainer: {
    alignItems: 'center',
    marginVertical: spacing.md,
  },
  progressBar: {
    marginVertical: spacing.md,
  },
  stats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: spacing.md,
  },
  stat: {
    alignItems: 'center',
    flex: 1,
  },
  statDivider: {
    width: 1,
    backgroundColor: colors.chrome.silver,
    marginHorizontal: spacing.md,
  },
  hint: {
    marginTop: spacing.sm,
  },
});

export default StepCounter;

