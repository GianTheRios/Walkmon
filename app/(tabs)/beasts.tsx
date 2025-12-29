/**
 * Beasts Screen - View and manage your beast collection
 */

import React, { useEffect, useState } from 'react';
import { View, StyleSheet, ScrollView, Pressable, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, { FadeIn, SlideInRight, FadeInDown } from 'react-native-reanimated';
import { CloudBackground, Y2KWindow, Y2KButton, PixelText, Y2KCard, Y2KProgressBar } from '@/components/ui';
import { BeastSprite } from '@/components/BeastSprite';
import { colors, spacing } from '@/theme';
import { useStore } from '@/lib/store';
import type { BeastType, UserBeastWithDetails } from '@/types/database';

export default function BeastsScreen() {
  const { userBeasts, activeBeast, fetchUserBeasts, setActiveBeast } = useStore();
  const [selectedBeast, setSelectedBeast] = useState<UserBeastWithDetails | null>(null);

  useEffect(() => {
    fetchUserBeasts();
  }, []);

  const handleSelectBeast = (beast: UserBeastWithDetails) => {
    setSelectedBeast(beast);
  };

  const handleSetActive = async () => {
    if (!selectedBeast) return;
    
    try {
      await setActiveBeast(selectedBeast.id);
      Alert.alert('Success', `${selectedBeast.beast.name} is now your active beast!`);
    } catch (error) {
      Alert.alert('Error', 'Failed to set active beast');
    }
  };

  return (
    <CloudBackground variant="day">
      <SafeAreaView style={styles.container} edges={['top']}>
        <Animated.View entering={FadeIn.duration(500)} style={styles.header}>
          <PixelText size="lg" color={colors.ui.white} align="center">
            MY BEASTS
          </PixelText>
          <PixelText size="xs" color={colors.accent.tealLight} align="center">
            {userBeasts.length} BEASTS COLLECTED
          </PixelText>
        </Animated.View>

        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
        >
          {userBeasts.length === 0 ? (
            <Y2KCard variant="default" style={styles.emptyCard}>
              <PixelText size="sm" color={colors.ui.black} align="center">
                NO BEASTS YET!
              </PixelText>
              <PixelText variant="body" size="md" color={colors.chrome.shadow} align="center" style={styles.emptyText}>
                Complete the personality quiz to get your first beast.
              </PixelText>
            </Y2KCard>
          ) : (
            <View style={styles.grid}>
              {userBeasts.map((beast, index) => (
                <Animated.View
                  key={beast.id}
                  entering={SlideInRight.delay(index * 100).springify()}
                >
                  <BeastCard
                    beast={beast}
                    isActive={activeBeast?.id === beast.id}
                    isSelected={selectedBeast?.id === beast.id}
                    onPress={() => handleSelectBeast(beast)}
                  />
                </Animated.View>
              ))}
            </View>
          )}

          {/* Selected Beast Details */}
          {selectedBeast && (
            <Animated.View entering={FadeInDown.springify()} style={styles.detailsSection}>
              <Y2KWindow
                title={selectedBeast.nickname || selectedBeast.beast.name}
                variant="accent"
              >
                <View style={styles.detailsContent}>
                  <View style={styles.detailsTop}>
                    <BeastSprite
                      name={selectedBeast.beast.name}
                      type={selectedBeast.beast.type as BeastType}
                      size="lg"
                      level={selectedBeast.level}
                      showName={false}
                    />
                    
                    <View style={styles.detailsInfo}>
                      <View style={styles.detailRow}>
                        <PixelText size="xs" color={colors.ui.black}>LEVEL</PixelText>
                        <PixelText size="md" color={colors.sky.dark}>{selectedBeast.level}</PixelText>
                      </View>
                      <View style={styles.detailRow}>
                        <PixelText size="xs" color={colors.ui.black}>TYPE</PixelText>
                        <PixelText size="xs" color={colors.sky.dark}>
                          {selectedBeast.beast.type.toUpperCase()}
                        </PixelText>
                      </View>
                      <View style={styles.detailRow}>
                        <PixelText size="xs" color={colors.ui.black}>RARITY</PixelText>
                        <PixelText size="xs" color={colors.accent.orange}>
                          {selectedBeast.beast.rarity.toUpperCase()}
                        </PixelText>
                      </View>
                    </View>
                  </View>

                  <PixelText
                    variant="body"
                    size="sm"
                    color={colors.ui.black}
                    style={styles.description}
                  >
                    {selectedBeast.beast.description}
                  </PixelText>

                  <View style={styles.statsSection}>
                    <PixelText size="xs" color={colors.ui.black} style={styles.statsTitle}>
                      STATS
                    </PixelText>
                    <StatRow label="HP" value={selectedBeast.beast.base_hp + selectedBeast.level * 10} max={200} />
                    <StatRow label="ATK" value={selectedBeast.beast.base_attack + selectedBeast.level * 2} max={150} />
                    <StatRow label="DEF" value={selectedBeast.beast.base_defense + selectedBeast.level * 2} max={150} />
                    <StatRow label="SPD" value={selectedBeast.beast.base_speed + selectedBeast.level} max={150} />
                  </View>

                  {activeBeast?.id !== selectedBeast.id && (
                    <Y2KButton
                      onPress={handleSetActive}
                      variant="primary"
                      size="md"
                      style={styles.activeButton}
                    >
                      SET AS ACTIVE
                    </Y2KButton>
                  )}
                </View>
              </Y2KWindow>
            </Animated.View>
          )}
        </ScrollView>
      </SafeAreaView>
    </CloudBackground>
  );
}

interface BeastCardProps {
  beast: UserBeastWithDetails;
  isActive: boolean;
  isSelected: boolean;
  onPress: () => void;
}

const BeastCard: React.FC<BeastCardProps> = ({ beast, isActive, isSelected, onPress }) => {
  return (
    <Pressable onPress={onPress}>
      <Y2KCard
        variant="beast"
        style={[
          styles.beastCard,
          isSelected && styles.beastCardSelected,
          isActive && styles.beastCardActive,
        ]}
        glowColor={isActive ? colors.accent.orange : isSelected ? colors.accent.teal : undefined}
      >
        {isActive && (
          <View style={styles.activeBadge}>
            <PixelText size="xs" color={colors.ui.white}>★</PixelText>
          </View>
        )}
        <BeastSprite
          name={beast.beast.name}
          type={beast.beast.type as BeastType}
          size="sm"
          animated={isSelected}
          showName={false}
        />
        <PixelText size="xs" color={colors.ui.black} align="center" numberOfLines={1}>
          {beast.nickname || beast.beast.name}
        </PixelText>
        <PixelText size="xs" color={colors.chrome.shadow} align="center">
          LV.{beast.level}
        </PixelText>
      </Y2KCard>
    </Pressable>
  );
};

interface StatRowProps {
  label: string;
  value: number;
  max: number;
}

const StatRow: React.FC<StatRowProps> = ({ label, value, max }) => (
  <View style={styles.statRow}>
    <PixelText size="xs" color={colors.ui.black} style={styles.statLabel}>
      {label}
    </PixelText>
    <View style={styles.statBarContainer}>
      <View style={[styles.statBar, { width: `${(value / max) * 100}%` }]} />
    </View>
    <PixelText size="xs" color={colors.ui.black} style={styles.statValue}>
      {value}
    </PixelText>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: spacing.screen.horizontal,
    paddingTop: spacing.md,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: spacing.screen.horizontal,
    paddingBottom: spacing.xxxl,
  },
  emptyCard: {
    padding: spacing.xl,
    alignItems: 'center',
  },
  emptyText: {
    marginTop: spacing.sm,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    justifyContent: 'flex-start',
  },
  beastCard: {
    width: 100,
    padding: spacing.sm,
    alignItems: 'center',
  },
  beastCardSelected: {
    borderColor: colors.accent.teal,
    borderWidth: 3,
  },
  beastCardActive: {
    borderColor: colors.accent.orange,
    borderWidth: 3,
  },
  activeBadge: {
    position: 'absolute',
    top: -4,
    right: -4,
    backgroundColor: colors.accent.orange,
    width: 20,
    height: 20,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 10,
  },
  detailsSection: {
    marginTop: spacing.xl,
  },
  detailsContent: {
    padding: spacing.md,
  },
  detailsTop: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  detailsInfo: {
    flex: 1,
    marginLeft: spacing.lg,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.xs,
  },
  description: {
    marginTop: spacing.md,
    marginBottom: spacing.lg,
  },
  statsSection: {
    marginBottom: spacing.md,
  },
  statsTitle: {
    marginBottom: spacing.sm,
  },
  statRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  statLabel: {
    width: 35,
  },
  statBarContainer: {
    flex: 1,
    height: 8,
    backgroundColor: colors.chrome.silver,
    borderRadius: 4,
    marginHorizontal: spacing.sm,
    overflow: 'hidden',
  },
  statBar: {
    height: '100%',
    backgroundColor: colors.accent.teal,
    borderRadius: 4,
  },
  statValue: {
    width: 30,
    textAlign: 'right',
  },
  activeButton: {
    marginTop: spacing.sm,
  },
});

