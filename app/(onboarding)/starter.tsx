/**
 * Starter Selection Screen
 * Choose your first beast based on personality test results
 */

import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, Pressable, Alert } from 'react-native';
import { router } from 'expo-router';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withSequence,
  FadeIn,
  SlideInDown,
} from 'react-native-reanimated';
import { CloudBackground, Y2KWindow, Y2KButton, PixelText, Y2KCard, Y2KProgressBar } from '@/components/ui';
import { BeastSprite } from '@/components/BeastSprite';
import { colors, spacing, animations } from '@/theme';
import { useStore } from '@/lib/store';
import type { Beast, BeastType } from '@/types/database';

export default function StarterScreen() {
  const [selectedBeast, setSelectedBeast] = useState<Beast | null>(null);
  const [loading, setLoading] = useState(false);
  const { availableStarters, selectStarter, profile } = useStore();

  const personalityDescriptions = {
    brave: "Your fiery spirit burns bright! These beasts match your courage.",
    calm: "Your peaceful nature flows deep. These beasts share your tranquility.",
    curious: "Your curious mind seeks knowledge. These beasts love to explore too!",
  };

  const handleSelectBeast = (beast: Beast) => {
    setSelectedBeast(beast);
  };

  const handleConfirm = async () => {
    if (!selectedBeast) return;

    setLoading(true);
    try {
      await selectStarter(selectedBeast.id);
      router.replace('/(tabs)');
    } catch (error) {
      Alert.alert('Error', 'Failed to select starter. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <CloudBackground>
      <View style={styles.container}>
        <Animated.View entering={FadeIn.duration(500)} style={styles.header}>
          <PixelText size="lg" color={colors.ui.white} align="center">
            CHOOSE YOUR PARTNER
          </PixelText>
          {profile?.personality_type && (
            <PixelText
              variant="body"
              size="md"
              color={colors.accent.tealLight}
              align="center"
              style={styles.description}
            >
              {personalityDescriptions[profile.personality_type]}
            </PixelText>
          )}
        </Animated.View>

        <ScrollView
          style={styles.content}
          contentContainerStyle={styles.contentContainer}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.startersGrid}>
            {availableStarters.map((beast, index) => (
              <Animated.View
                key={beast.id}
                entering={SlideInDown.delay(index * 150).springify()}
              >
                <StarterCard
                  beast={beast}
                  selected={selectedBeast?.id === beast.id}
                  onPress={() => handleSelectBeast(beast)}
                />
              </Animated.View>
            ))}
          </View>

          {selectedBeast && (
            <Animated.View entering={FadeIn.duration(300)} style={styles.selectedInfo}>
              <Y2KWindow title={selectedBeast.name.toUpperCase()} variant="accent">
                <View style={styles.selectedContent}>
                  <PixelText
                    variant="body"
                    size="md"
                    color={colors.ui.black}
                    align="center"
                    style={styles.selectedDescription}
                  >
                    {selectedBeast.description}
                  </PixelText>

                  <View style={styles.statsContainer}>
                    <StatBar label="HP" value={selectedBeast.base_hp} maxValue={150} variant="hp" />
                    <StatBar label="ATK" value={selectedBeast.base_attack} maxValue={100} variant="xp" />
                    <StatBar label="DEF" value={selectedBeast.base_defense} maxValue={100} variant="steps" />
                    <StatBar label="SPD" value={selectedBeast.base_speed} maxValue={100} variant="default" />
                  </View>

                  <Y2KButton
                    onPress={handleConfirm}
                    variant="primary"
                    size="lg"
                    disabled={loading}
                    style={styles.confirmButton}
                  >
                    {loading ? 'BONDING...' : `CHOOSE ${selectedBeast.name.toUpperCase()}!`}
                  </Y2KButton>
                </View>
              </Y2KWindow>
            </Animated.View>
          )}
        </ScrollView>
      </View>
    </CloudBackground>
  );
}

interface StarterCardProps {
  beast: Beast;
  selected: boolean;
  onPress: () => void;
}

const StarterCard: React.FC<StarterCardProps> = ({ beast, selected, onPress }) => {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePress = () => {
    scale.value = withSequence(
      withSpring(0.95, animations.spring.snappy),
      withSpring(1.05, animations.spring.bouncy),
      withSpring(1, animations.spring.gentle)
    );
    onPress();
  };

  return (
    <Pressable onPress={handlePress}>
      <Animated.View style={animatedStyle}>
        <Y2KCard
          variant="beast"
          style={[
            styles.starterCard,
            selected && styles.starterCardSelected,
          ]}
          glowColor={selected ? colors.accent.orange : undefined}
        >
          <BeastSprite
            name={beast.name}
            type={beast.type as BeastType}
            size="lg"
            animated={selected}
            showName={false}
          />
          <PixelText
            size="xs"
            color={colors.ui.black}
            align="center"
            style={styles.beastName}
          >
            {beast.name.toUpperCase()}
          </PixelText>
          <View style={styles.typeTag}>
            <PixelText size="xs" color={colors.ui.white}>
              {beast.type.toUpperCase()}
            </PixelText>
          </View>
        </Y2KCard>
      </Animated.View>
    </Pressable>
  );
};

interface StatBarProps {
  label: string;
  value: number;
  maxValue: number;
  variant: 'hp' | 'xp' | 'steps' | 'default';
}

const StatBar: React.FC<StatBarProps> = ({ label, value, maxValue, variant }) => (
  <View style={styles.statRow}>
    <PixelText size="xs" color={colors.ui.black} style={styles.statLabel}>
      {label}
    </PixelText>
    <View style={styles.statBar}>
      <Y2KProgressBar
        value={value}
        maxValue={maxValue}
        variant={variant}
        size="sm"
        showValue={false}
        animated={false}
      />
    </View>
    <PixelText size="xs" color={colors.ui.black} style={styles.statValue}>
      {value}
    </PixelText>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: spacing.xxxl,
  },
  header: {
    paddingHorizontal: spacing.screen.horizontal,
    marginBottom: spacing.lg,
  },
  description: {
    marginTop: spacing.sm,
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    padding: spacing.screen.horizontal,
    paddingBottom: spacing.xxxl,
  },
  startersGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: spacing.md,
    marginBottom: spacing.xl,
  },
  starterCard: {
    width: 160,
    alignItems: 'center',
    padding: spacing.md,
  },
  starterCardSelected: {
    borderColor: colors.accent.orange,
    borderWidth: 4,
  },
  beastName: {
    marginTop: spacing.sm,
  },
  typeTag: {
    backgroundColor: colors.sky.dark,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xxs,
    borderRadius: spacing.radius.sm,
    marginTop: spacing.xs,
  },
  selectedInfo: {
    marginTop: spacing.md,
  },
  selectedContent: {
    paddingVertical: spacing.md,
  },
  selectedDescription: {
    marginBottom: spacing.lg,
  },
  statsContainer: {
    marginBottom: spacing.lg,
  },
  statRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  statLabel: {
    width: 40,
  },
  statBar: {
    flex: 1,
    marginHorizontal: spacing.sm,
  },
  statValue: {
    width: 30,
    textAlign: 'right',
  },
  confirmButton: {
    marginTop: spacing.sm,
  },
});

