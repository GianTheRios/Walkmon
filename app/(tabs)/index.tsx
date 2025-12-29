/**
 * Home/Walk Screen - Main walking and step tracking screen
 */

import React, { useEffect, useState } from 'react';
import { View, StyleSheet, ScrollView, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, { FadeIn, SlideInUp } from 'react-native-reanimated';
import { CloudBackground, Y2KWindow, Y2KButton, PixelText, Y2KCard, Y2KProgressBar } from '@/components/ui';
import { BeastSprite } from '@/components/BeastSprite';
import { StepCounter } from '@/components/StepCounter';
import { colors, spacing } from '@/theme';
import { useStore } from '@/lib/store';
import { shouldTriggerEncounter } from '@/lib/stepTracker';
import type { BeastType } from '@/types/database';

export default function HomeScreen() {
  const {
    profile,
    activeBeast,
    todaySteps,
    currentEncounter,
    triggerEncounter,
    addSteps,
    syncSteps,
  } = useStore();

  const [stepsSinceEncounter, setStepsSinceEncounter] = useState(0);

  const handleStepsUpdated = (steps: number) => {
    setStepsSinceEncounter((prev) => prev + 1);
    
    // Check for random encounter every 100 steps
    if (stepsSinceEncounter > 0 && stepsSinceEncounter % 100 === 0) {
      if (shouldTriggerEncounter(stepsSinceEncounter)) {
        handleEncounter();
      }
    }
  };

  const handleEncounter = async () => {
    await triggerEncounter();
    setStepsSinceEncounter(0);
  };

  const handleSyncSteps = async () => {
    try {
      await syncSteps();
      Alert.alert('Success', 'Steps synced successfully!');
    } catch (error) {
      Alert.alert('Error', 'Failed to sync steps');
    }
  };

  // Calculate level progress
  const expForNextLevel = activeBeast ? activeBeast.level * 100 : 100;
  const expProgress = activeBeast ? activeBeast.experience / expForNextLevel : 0;

  return (
    <CloudBackground>
      <SafeAreaView style={styles.container} edges={['top']}>
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
        >
          {/* Header */}
          <Animated.View entering={FadeIn.duration(500)} style={styles.header}>
            <PixelText size="lg" color={colors.ui.white} align="center">
              WALKMON
            </PixelText>
            {profile?.username && (
              <PixelText size="xs" color={colors.accent.tealLight} align="center">
                Trainer {profile.username}
              </PixelText>
            )}
          </Animated.View>

          {/* Active Beast Display */}
          {activeBeast && (
            <Animated.View entering={SlideInUp.delay(200).springify()}>
              <Y2KWindow title={activeBeast.nickname || activeBeast.beast.name} style={styles.beastWindow}>
                <View style={styles.beastContent}>
                  <BeastSprite
                    name={activeBeast.beast.name}
                    type={activeBeast.beast.type as BeastType}
                    size="xl"
                    level={activeBeast.level}
                  />
                  
                  <View style={styles.beastStats}>
                    <Y2KProgressBar
                      value={activeBeast.current_hp}
                      maxValue={activeBeast.beast.base_hp + (activeBeast.level * 10)}
                      label="HP"
                      variant="hp"
                      size="sm"
                    />
                    <Y2KProgressBar
                      value={activeBeast.experience}
                      maxValue={expForNextLevel}
                      label="EXP"
                      variant="xp"
                      size="sm"
                      style={styles.expBar}
                    />
                  </View>
                </View>
              </Y2KWindow>
            </Animated.View>
          )}

          {/* Step Counter */}
          <Animated.View entering={SlideInUp.delay(400).springify()} style={styles.stepSection}>
            <StepCounter
              dailyGoal={10000}
              onStepsUpdated={handleStepsUpdated}
            />
          </Animated.View>

          {/* Quick Actions */}
          <Animated.View entering={SlideInUp.delay(600).springify()} style={styles.actions}>
            <Y2KButton
              onPress={handleSyncSteps}
              variant="secondary"
              size="md"
              style={styles.actionButton}
            >
              SYNC STEPS
            </Y2KButton>
            <Y2KButton
              onPress={handleEncounter}
              variant="fire"
              size="md"
              style={styles.actionButton}
            >
              HUNT BEASTS
            </Y2KButton>
          </Animated.View>

          {/* Tips */}
          <Animated.View entering={FadeIn.delay(800)} style={styles.tips}>
            <Y2KCard variant="default">
              <PixelText size="xs" color={colors.sky.dark}>
                TIP OF THE DAY
              </PixelText>
              <PixelText variant="body" size="sm" color={colors.ui.black} style={styles.tipText}>
                Walk more to encounter wild beasts! Every 500 steps increases your chance of finding one.
              </PixelText>
            </Y2KCard>
          </Animated.View>
        </ScrollView>
      </SafeAreaView>
    </CloudBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: spacing.screen.horizontal,
    paddingBottom: spacing.xxxl,
  },
  header: {
    marginBottom: spacing.lg,
    marginTop: spacing.md,
  },
  beastWindow: {
    marginBottom: spacing.lg,
  },
  beastContent: {
    alignItems: 'center',
    paddingVertical: spacing.md,
  },
  beastStats: {
    width: '100%',
    marginTop: spacing.lg,
  },
  expBar: {
    marginTop: spacing.sm,
  },
  stepSection: {
    marginBottom: spacing.lg,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.lg,
    gap: spacing.md,
  },
  actionButton: {
    flex: 1,
  },
  tips: {
    marginBottom: spacing.lg,
  },
  tipText: {
    marginTop: spacing.xs,
  },
});
