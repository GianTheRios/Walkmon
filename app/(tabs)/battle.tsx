/**
 * Battle Screen - PvE battle system
 */

import React, { useState, useEffect, useCallback } from 'react';
import { View, StyleSheet, ScrollView, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, {
  FadeIn,
  SlideInLeft,
  SlideInRight,
  useSharedValue,
  useAnimatedStyle,
  withSequence,
  withSpring,
  withTiming,
  runOnJS,
} from 'react-native-reanimated';
import { CloudBackground, Y2KWindow, Y2KButton, PixelText, Y2KCard, Y2KProgressBar } from '@/components/ui';
import { BeastSprite } from '@/components/BeastSprite';
import { colors, spacing, animations } from '@/theme';
import { useStore } from '@/lib/store';
import type { BeastType, Beast, Move } from '@/types/database';

// Simplified moves for demo
const DEMO_MOVES: Move[] = [
  { id: 1, name: 'Tackle', type: 'nature', power: 40, accuracy: 100, description: 'A basic tackle attack', created_at: '' },
  { id: 2, name: 'Ember', type: 'fire', power: 45, accuracy: 95, description: 'A small flame attack', created_at: '' },
  { id: 3, name: 'Splash', type: 'water', power: 45, accuracy: 95, description: 'A water attack', created_at: '' },
  { id: 4, name: 'Quick Attack', type: 'light', power: 40, accuracy: 100, description: 'Always goes first', created_at: '' },
];

interface BattleState {
  playerHP: number;
  enemyHP: number;
  turn: 'player' | 'enemy';
  battleLog: string[];
  isOver: boolean;
  winner: 'player' | 'enemy' | null;
}

export default function BattleScreen() {
  const { activeBeast, currentEncounter, completeEncounter, triggerEncounter, addExperience } = useStore();
  const [battleState, setBattleState] = useState<BattleState | null>(null);
  const [isAnimating, setIsAnimating] = useState(false);

  const playerShake = useSharedValue(0);
  const enemyShake = useSharedValue(0);
  const damageFlash = useSharedValue(0);

  const playerAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: playerShake.value }],
  }));

  const enemyAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: enemyShake.value }],
  }));

  // Initialize battle when encounter starts
  useEffect(() => {
    if (currentEncounter && activeBeast && !battleState) {
      const playerMaxHP = activeBeast.beast.base_hp + activeBeast.level * 10;
      const enemyMaxHP = currentEncounter.beast.base_hp;

      setBattleState({
        playerHP: playerMaxHP,
        enemyHP: enemyMaxHP,
        turn: 'player',
        battleLog: [`A wild ${currentEncounter.beast.name} appeared!`],
        isOver: false,
        winner: null,
      });
    }
  }, [currentEncounter, activeBeast]);

  const calculateDamage = (
    attackerAttack: number,
    defenderDefense: number,
    movePower: number,
    attackerType: BeastType,
    moveType: BeastType,
    defenderType: BeastType
  ): number => {
    const baseDamage = (attackerAttack * movePower) / (defenderDefense + 50);
    const stab = attackerType === moveType ? 1.2 : 1; // Same Type Attack Bonus
    const typeMultiplier = getTypeMultiplier(moveType, defenderType);
    const variance = 0.85 + Math.random() * 0.15;
    
    return Math.max(1, Math.floor(baseDamage * stab * typeMultiplier * variance));
  };

  const getTypeMultiplier = (attackType: BeastType, defenseType: BeastType): number => {
    const chart: Record<BeastType, Record<BeastType, number>> = {
      fire: { nature: 2, water: 0.5, fire: 0.5, electric: 1, shadow: 1, light: 1 },
      water: { fire: 2, nature: 0.5, water: 0.5, electric: 0.5, shadow: 1, light: 1 },
      nature: { water: 2, fire: 0.5, nature: 0.5, electric: 1, shadow: 1, light: 1 },
      electric: { water: 2, nature: 0.5, fire: 1, electric: 0.5, shadow: 1, light: 0.5 },
      shadow: { light: 2, shadow: 0.5, fire: 1, water: 1, nature: 1, electric: 1 },
      light: { shadow: 2, light: 0.5, fire: 1, water: 1, nature: 1, electric: 2 },
    };
    return chart[attackType]?.[defenseType] ?? 1;
  };

  const handlePlayerAttack = useCallback((move: Move) => {
    if (!battleState || !activeBeast || !currentEncounter || battleState.isOver || isAnimating) return;
    if (battleState.turn !== 'player') return;

    setIsAnimating(true);

    // Calculate damage
    const damage = calculateDamage(
      activeBeast.beast.base_attack + activeBeast.level * 2,
      currentEncounter.beast.base_defense,
      move.power,
      activeBeast.beast.type as BeastType,
      move.type as BeastType,
      currentEncounter.beast.type as BeastType
    );

    // Animate attack
    enemyShake.value = withSequence(
      withSpring(-10, animations.spring.snappy),
      withSpring(10, animations.spring.snappy),
      withSpring(0, animations.spring.gentle)
    );

    const newEnemyHP = Math.max(0, battleState.enemyHP - damage);
    const newLog = [...battleState.battleLog, `${activeBeast.beast.name} used ${move.name}! ${damage} damage!`];

    setTimeout(() => {
      if (newEnemyHP <= 0) {
        // Player wins
        setBattleState({
          ...battleState,
          enemyHP: 0,
          battleLog: [...newLog, `${currentEncounter.beast.name} was defeated!`],
          isOver: true,
          winner: 'player',
        });
        setIsAnimating(false);
      } else {
        // Enemy turn
        setBattleState({
          ...battleState,
          enemyHP: newEnemyHP,
          turn: 'enemy',
          battleLog: newLog,
        });
        
        // Enemy attacks after delay
        setTimeout(() => handleEnemyAttack(newEnemyHP, newLog), 1000);
      }
    }, 500);
  }, [battleState, activeBeast, currentEncounter, isAnimating]);

  const handleEnemyAttack = (currentEnemyHP: number, currentLog: string[]) => {
    if (!battleState || !activeBeast || !currentEncounter) return;

    const enemyMove = DEMO_MOVES[Math.floor(Math.random() * DEMO_MOVES.length)];
    const damage = calculateDamage(
      currentEncounter.beast.base_attack,
      activeBeast.beast.base_defense + activeBeast.level * 2,
      enemyMove.power,
      currentEncounter.beast.type as BeastType,
      enemyMove.type as BeastType,
      activeBeast.beast.type as BeastType
    );

    // Animate hit
    playerShake.value = withSequence(
      withSpring(-10, animations.spring.snappy),
      withSpring(10, animations.spring.snappy),
      withSpring(0, animations.spring.gentle)
    );

    const newPlayerHP = Math.max(0, battleState.playerHP - damage);
    const newLog = [...currentLog, `${currentEncounter.beast.name} used ${enemyMove.name}! ${damage} damage!`];

    setTimeout(() => {
      if (newPlayerHP <= 0) {
        // Enemy wins
        setBattleState({
          ...battleState,
          playerHP: 0,
          enemyHP: currentEnemyHP,
          battleLog: [...newLog, `${activeBeast.beast.name} fainted!`],
          isOver: true,
          winner: 'enemy',
        });
      } else {
        setBattleState({
          ...battleState,
          playerHP: newPlayerHP,
          enemyHP: currentEnemyHP,
          turn: 'player',
          battleLog: newLog,
        });
      }
      setIsAnimating(false);
    }, 500);
  };

  const handleBattleEnd = async (result: 'caught' | 'defeated' | 'fled') => {
    if (result === 'defeated' && battleState?.winner === 'player') {
      // Award XP
      const xpGained = currentEncounter ? currentEncounter.beast.base_hp / 2 : 50;
      await addExperience(Math.floor(xpGained));
    }
    
    await completeEncounter(result);
    setBattleState(null);
  };

  const handleFlee = () => {
    Alert.alert('Run Away?', 'Are you sure you want to flee?', [
      { text: 'Stay', style: 'cancel' },
      { text: 'Run', onPress: () => handleBattleEnd('fled') },
    ]);
  };

  const handleFindBattle = async () => {
    await triggerEncounter();
  };

  // No battle active
  if (!currentEncounter || !activeBeast) {
    return (
      <CloudBackground variant="night">
        <SafeAreaView style={styles.container} edges={['top']}>
          <View style={styles.noBattle}>
            <PixelText size="lg" color={colors.ui.white} align="center">
              BATTLE ARENA
            </PixelText>
            <Y2KCard variant="default" style={styles.noBattleCard}>
              <PixelText variant="body" size="md" color={colors.ui.black} align="center">
                No active battle. Walk around to encounter wild beasts, or hunt for one!
              </PixelText>
              <Y2KButton
                onPress={handleFindBattle}
                variant="fire"
                size="lg"
                style={styles.huntButton}
              >
                HUNT FOR BEASTS
              </Y2KButton>
            </Y2KCard>
          </View>
        </SafeAreaView>
      </CloudBackground>
    );
  }

  const playerMaxHP = activeBeast.beast.base_hp + activeBeast.level * 10;
  const enemyMaxHP = currentEncounter.beast.base_hp;

  return (
    <CloudBackground variant="night">
      <SafeAreaView style={styles.container} edges={['top']}>
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
        >
          {/* Enemy */}
          <Animated.View entering={SlideInRight.duration(500)} style={styles.enemySection}>
            <Animated.View style={[styles.beastContainer, enemyAnimatedStyle]}>
              <BeastSprite
                name={currentEncounter.beast.name}
                type={currentEncounter.beast.type as BeastType}
                size="lg"
                level={1}
                showName={false}
              />
            </Animated.View>
            <View style={styles.hpContainer}>
              <PixelText size="xs" color={colors.ui.white}>
                {currentEncounter.beast.name.toUpperCase()}
              </PixelText>
              <Y2KProgressBar
                value={battleState?.enemyHP ?? enemyMaxHP}
                maxValue={enemyMaxHP}
                variant="hp"
                size="sm"
              />
            </View>
          </Animated.View>

          {/* Player */}
          <Animated.View entering={SlideInLeft.duration(500)} style={styles.playerSection}>
            <View style={styles.hpContainer}>
              <PixelText size="xs" color={colors.ui.white}>
                {activeBeast.beast.name.toUpperCase()} LV.{activeBeast.level}
              </PixelText>
              <Y2KProgressBar
                value={battleState?.playerHP ?? playerMaxHP}
                maxValue={playerMaxHP}
                variant="hp"
                size="sm"
              />
            </View>
            <Animated.View style={[styles.beastContainer, playerAnimatedStyle]}>
              <BeastSprite
                name={activeBeast.beast.name}
                type={activeBeast.beast.type as BeastType}
                size="lg"
                showName={false}
              />
            </Animated.View>
          </Animated.View>

          {/* Battle Log */}
          <Y2KWindow title="BATTLE LOG" style={styles.logWindow}>
            <View style={styles.logContent}>
              {battleState?.battleLog.slice(-3).map((log, index) => (
                <PixelText
                  key={index}
                  variant="body"
                  size="sm"
                  color={colors.ui.black}
                  style={styles.logLine}
                >
                  {log}
                </PixelText>
              ))}
            </View>
          </Y2KWindow>

          {/* Actions */}
          {battleState?.isOver ? (
            <View style={styles.endActions}>
              <PixelText size="lg" color={colors.ui.white} align="center" style={styles.endText}>
                {battleState.winner === 'player' ? 'VICTORY!' : 'DEFEAT...'}
              </PixelText>
              <Y2KButton
                onPress={() => handleBattleEnd(battleState.winner === 'player' ? 'defeated' : 'fled')}
                variant={battleState.winner === 'player' ? 'primary' : 'secondary'}
                size="lg"
              >
                {battleState.winner === 'player' ? 'COLLECT REWARDS' : 'RETURN'}
              </Y2KButton>
            </View>
          ) : (
            <View style={styles.actions}>
              <View style={styles.moveGrid}>
                {DEMO_MOVES.map((move) => (
                  <Y2KButton
                    key={move.id}
                    onPress={() => handlePlayerAttack(move)}
                    variant={battleState?.turn === 'player' && !isAnimating ? 'primary' : 'secondary'}
                    size="sm"
                    disabled={battleState?.turn !== 'player' || isAnimating}
                    style={styles.moveButton}
                  >
                    {move.name.toUpperCase()}
                  </Y2KButton>
                ))}
              </View>
              <Y2KButton
                onPress={handleFlee}
                variant="ghost"
                size="sm"
                style={styles.fleeButton}
              >
                RUN AWAY
              </Y2KButton>
            </View>
          )}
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
  noBattle: {
    flex: 1,
    justifyContent: 'center',
    padding: spacing.screen.horizontal,
  },
  noBattleCard: {
    marginTop: spacing.xl,
    padding: spacing.xl,
    alignItems: 'center',
  },
  huntButton: {
    marginTop: spacing.lg,
  },
  enemySection: {
    alignItems: 'flex-end',
    marginBottom: spacing.lg,
  },
  playerSection: {
    alignItems: 'flex-start',
    marginBottom: spacing.lg,
  },
  beastContainer: {
    marginVertical: spacing.sm,
  },
  hpContainer: {
    width: 180,
  },
  logWindow: {
    marginBottom: spacing.lg,
  },
  logContent: {
    minHeight: 60,
  },
  logLine: {
    marginVertical: spacing.xxs,
  },
  actions: {
    alignItems: 'center',
  },
  moveGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  moveButton: {
    width: '45%',
  },
  fleeButton: {
    marginTop: spacing.sm,
  },
  endActions: {
    alignItems: 'center',
  },
  endText: {
    marginBottom: spacing.lg,
  },
});

