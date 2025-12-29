/**
 * Profile Screen - Trainer profile and settings
 */

import React from 'react';
import { View, StyleSheet, ScrollView, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import Animated, { FadeIn, SlideInUp } from 'react-native-reanimated';
import { CloudBackground, Y2KWindow, Y2KButton, PixelText, Y2KCard, Y2KProgressBar } from '@/components/ui';
import { colors, spacing } from '@/theme';
import { useStore } from '@/lib/store';
import { formatSteps } from '@/lib/stepTracker';

export default function ProfileScreen() {
  const {
    user,
    profile,
    userBeasts,
    totalSteps,
    signOut,
  } = useStore();

  const handleSignOut = () => {
    Alert.alert('Sign Out', 'Are you sure you want to sign out?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Sign Out',
        style: 'destructive',
        onPress: async () => {
          await signOut();
          router.replace('/(auth)/login');
        },
      },
    ]);
  };

  // Calculate trainer level from total steps
  const trainerLevel = Math.floor(totalSteps / 10000) + 1;
  const stepsToNextLevel = 10000 - (totalSteps % 10000);
  const levelProgress = (totalSteps % 10000) / 10000;

  // Stats
  const totalBeastsOwned = userBeasts.length;
  const highestLevel = userBeasts.reduce((max, beast) => Math.max(max, beast.level), 0);

  const personalityDescriptions = {
    brave: '🔥 Brave Spirit',
    calm: '💧 Calm Mind',
    curious: '🌿 Curious Soul',
  };

  return (
    <CloudBackground variant="sunset">
      <SafeAreaView style={styles.container} edges={['top']}>
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
        >
          {/* Header */}
          <Animated.View entering={FadeIn.duration(500)} style={styles.header}>
            <PixelText size="lg" color={colors.ui.white} align="center">
              TRAINER PROFILE
            </PixelText>
          </Animated.View>

          {/* Profile Card */}
          <Animated.View entering={SlideInUp.delay(200).springify()}>
            <Y2KWindow title="TRAINER INFO" variant="accent" style={styles.profileWindow}>
              <View style={styles.profileContent}>
                {/* Avatar placeholder */}
                <View style={styles.avatar}>
                  <PixelText size="hero" color={colors.ui.white}>
                    👤
                  </PixelText>
                </View>

                <View style={styles.profileInfo}>
                  <PixelText size="lg" color={colors.ui.black}>
                    {profile?.username || 'TRAINER'}
                  </PixelText>
                  <PixelText size="xs" color={colors.chrome.shadow}>
                    {user?.email}
                  </PixelText>
                  {profile?.personality_type && (
                    <PixelText size="sm" color={colors.accent.orange} style={styles.personality}>
                      {personalityDescriptions[profile.personality_type]}
                    </PixelText>
                  )}
                </View>
              </View>

              {/* Trainer Level */}
              <View style={styles.levelSection}>
                <View style={styles.levelHeader}>
                  <PixelText size="sm" color={colors.ui.black}>
                    TRAINER LEVEL
                  </PixelText>
                  <PixelText size="lg" color={colors.sky.dark}>
                    {trainerLevel}
                  </PixelText>
                </View>
                <Y2KProgressBar
                  value={totalSteps % 10000}
                  maxValue={10000}
                  variant="xp"
                  size="md"
                  showValue={false}
                />
                <PixelText size="xs" color={colors.chrome.shadow} style={styles.levelHint}>
                  {formatSteps(stepsToNextLevel)} steps to next level
                </PixelText>
              </View>
            </Y2KWindow>
          </Animated.View>

          {/* Stats */}
          <Animated.View entering={SlideInUp.delay(400).springify()}>
            <Y2KWindow title="STATISTICS" style={styles.statsWindow}>
              <View style={styles.statsGrid}>
                <StatCard
                  icon="👟"
                  label="TOTAL STEPS"
                  value={formatSteps(totalSteps)}
                />
                <StatCard
                  icon="🐾"
                  label="BEASTS OWNED"
                  value={totalBeastsOwned.toString()}
                />
                <StatCard
                  icon="⭐"
                  label="HIGHEST LV"
                  value={highestLevel > 0 ? `LV.${highestLevel}` : '-'}
                />
                <StatCard
                  icon="🏆"
                  label="BATTLES WON"
                  value="0"
                />
              </View>
            </Y2KWindow>
          </Animated.View>

          {/* Achievements placeholder */}
          <Animated.View entering={SlideInUp.delay(600).springify()}>
            <Y2KCard variant="default" style={styles.achievementsCard}>
              <PixelText size="sm" color={colors.ui.black}>
                ACHIEVEMENTS
              </PixelText>
              <View style={styles.achievementsGrid}>
                <AchievementBadge emoji="🎯" name="First Steps" unlocked />
                <AchievementBadge emoji="🔥" name="Fire Starter" unlocked={profile?.personality_type === 'brave'} />
                <AchievementBadge emoji="💧" name="Water Soul" unlocked={profile?.personality_type === 'calm'} />
                <AchievementBadge emoji="🌿" name="Nature Friend" unlocked={profile?.personality_type === 'curious'} />
                <AchievementBadge emoji="🏃" name="10K Club" unlocked={totalSteps >= 10000} />
                <AchievementBadge emoji="👑" name="Beast Master" unlocked={totalBeastsOwned >= 5} />
              </View>
            </Y2KCard>
          </Animated.View>

          {/* Actions */}
          <Animated.View entering={FadeIn.delay(800)} style={styles.actions}>
            <Y2KButton
              onPress={handleSignOut}
              variant="secondary"
              size="md"
            >
              SIGN OUT
            </Y2KButton>
          </Animated.View>
        </ScrollView>
      </SafeAreaView>
    </CloudBackground>
  );
}

interface StatCardProps {
  icon: string;
  label: string;
  value: string;
}

const StatCard: React.FC<StatCardProps> = ({ icon, label, value }) => (
  <View style={styles.statCard}>
    <PixelText size="xl">{icon}</PixelText>
    <PixelText size="lg" color={colors.sky.dark} style={styles.statValue}>
      {value}
    </PixelText>
    <PixelText size="xs" color={colors.chrome.shadow}>
      {label}
    </PixelText>
  </View>
);

interface AchievementBadgeProps {
  emoji: string;
  name: string;
  unlocked: boolean;
}

const AchievementBadge: React.FC<AchievementBadgeProps> = ({ emoji, name, unlocked }) => (
  <View style={[styles.achievementBadge, !unlocked && styles.achievementLocked]}>
    <PixelText size="xl" style={!unlocked && styles.lockedEmoji}>
      {unlocked ? emoji : '🔒'}
    </PixelText>
    <PixelText size="xs" color={unlocked ? colors.ui.black : colors.chrome.silver} align="center">
      {name}
    </PixelText>
  </View>
);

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
  profileWindow: {
    marginBottom: spacing.lg,
  },
  profileContent: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.sky.dark,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.lg,
  },
  profileInfo: {
    flex: 1,
  },
  personality: {
    marginTop: spacing.xs,
  },
  levelSection: {
    marginTop: spacing.md,
  },
  levelHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  levelHint: {
    marginTop: spacing.xs,
  },
  statsWindow: {
    marginBottom: spacing.lg,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  statCard: {
    width: '48%',
    backgroundColor: colors.chrome.silver + '30',
    borderRadius: spacing.radius.md,
    padding: spacing.md,
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  statValue: {
    marginVertical: spacing.xxs,
  },
  achievementsCard: {
    marginBottom: spacing.lg,
    padding: spacing.lg,
  },
  achievementsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginTop: spacing.md,
  },
  achievementBadge: {
    width: '30%',
    alignItems: 'center',
    marginBottom: spacing.md,
    padding: spacing.sm,
  },
  achievementLocked: {
    opacity: 0.5,
  },
  lockedEmoji: {
    opacity: 0.5,
  },
  actions: {
    alignItems: 'center',
    marginTop: spacing.md,
  },
});

