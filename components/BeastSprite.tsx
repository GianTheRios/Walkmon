/**
 * BeastSprite - Low-poly style beast display
 * Displays beasts with Y2K aesthetic, idle animations, and type-based colors
 */

import React, { useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withSequence,
  withTiming,
  withSpring,
  Easing,
} from 'react-native-reanimated';
import { colors, animations } from '@/theme';
import { PixelText } from '@/components/ui';
import type { BeastType } from '@/types/database';

interface BeastSpriteProps {
  name: string;
  type: BeastType;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  animated?: boolean;
  showName?: boolean;
  level?: number;
}

const typeColors: Record<BeastType, { primary: string; secondary: string; accent: string }> = {
  fire: { primary: '#FF6B35', secondary: '#FFB86B', accent: '#FF9B50' },
  water: { primary: '#4ECDC4', secondary: '#6BC5E8', accent: '#7EDDD6' },
  nature: { primary: '#7CB342', secondary: '#9CCF63', accent: '#C8E6C9' },
  electric: { primary: '#FFD93D', secondary: '#FFF176', accent: '#FFEB3B' },
  shadow: { primary: '#6C5B7B', secondary: '#8E7B9B', accent: '#B39DDB' },
  light: { primary: '#FFF8E1', secondary: '#FFFFFF', accent: '#FFE082' },
};

const sizeConfig = {
  sm: { width: 60, height: 60, fontSize: 8 },
  md: { width: 100, height: 100, fontSize: 10 },
  lg: { width: 150, height: 150, fontSize: 12 },
  xl: { width: 200, height: 200, fontSize: 14 },
};

export const BeastSprite: React.FC<BeastSpriteProps> = ({
  name,
  type,
  size = 'md',
  animated = true,
  showName = true,
  level,
}) => {
  const bobY = useSharedValue(0);
  const blinkScale = useSharedValue(1);
  const typeColor = typeColors[type];
  const sizeStyle = sizeConfig[size];

  useEffect(() => {
    if (animated) {
      // Idle bobbing animation
      bobY.value = withRepeat(
        withSequence(
          withTiming(-animations.idle.bobAmount, {
            duration: animations.idle.bobDuration / 2,
            easing: Easing.inOut(Easing.sin),
          }),
          withTiming(0, {
            duration: animations.idle.bobDuration / 2,
            easing: Easing.inOut(Easing.sin),
          })
        ),
        -1,
        true
      );

      // Blink animation
      const startBlinking = () => {
        blinkScale.value = withSequence(
          withTiming(0.1, { duration: animations.idle.blinkDuration }),
          withTiming(1, { duration: animations.idle.blinkDuration })
        );
      };

      const blinkInterval = setInterval(startBlinking, animations.idle.blinkInterval);
      return () => clearInterval(blinkInterval);
    }
  }, [animated]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: bobY.value }],
  }));

  const eyeAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scaleY: blinkScale.value }],
  }));

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.spriteContainer, animatedStyle]}>
        {/* Beast body - low poly style */}
        <View
          style={[
            styles.body,
            {
              width: sizeStyle.width,
              height: sizeStyle.height,
              backgroundColor: typeColor.primary,
            },
          ]}
        >
          {/* Highlight facet */}
          <View
            style={[
              styles.highlightFacet,
              { backgroundColor: typeColor.secondary },
            ]}
          />

          {/* Shadow facet */}
          <View
            style={[
              styles.shadowFacet,
              { backgroundColor: typeColor.primary, opacity: 0.7 },
            ]}
          />

          {/* Face */}
          <View style={styles.face}>
            {/* Eyes */}
            <Animated.View style={[styles.eyesContainer, eyeAnimatedStyle]}>
              <View style={styles.eye} />
              <View style={styles.eye} />
            </Animated.View>

            {/* Mouth */}
            <View style={styles.mouth} />

            {/* Blush (kawaii style) */}
            <View style={[styles.blush, styles.blushLeft]} />
            <View style={[styles.blush, styles.blushRight]} />
          </View>

          {/* Type indicator ears/horns */}
          <View
            style={[
              styles.earLeft,
              { backgroundColor: typeColor.accent, borderColor: typeColor.primary },
            ]}
          />
          <View
            style={[
              styles.earRight,
              { backgroundColor: typeColor.accent, borderColor: typeColor.primary },
            ]}
          />
        </View>
      </Animated.View>

      {/* Name and level */}
      {showName && (
        <View style={styles.nameContainer}>
          <PixelText size="xs" color={colors.ui.white} align="center">
            {name.toUpperCase()}
          </PixelText>
          {level && (
            <PixelText size="xs" color={colors.accent.tealLight} align="center">
              LV.{level}
            </PixelText>
          )}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
  },
  spriteContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  body: {
    borderRadius: 20,
    position: 'relative',
    overflow: 'hidden',
    // Low-poly shadow effect
    shadowColor: '#000',
    shadowOffset: { width: 4, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 0,
    elevation: 8,
  },
  highlightFacet: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: '50%',
    bottom: '50%',
    borderBottomRightRadius: 100,
    opacity: 0.5,
  },
  shadowFacet: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    left: '30%',
    top: '30%',
    borderTopLeftRadius: 100,
  },
  face: {
    position: 'absolute',
    top: '30%',
    left: '15%',
    right: '15%',
    bottom: '25%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  eyesContainer: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 8,
  },
  eye: {
    width: 12,
    height: 14,
    backgroundColor: '#1A1A2E',
    borderRadius: 6,
  },
  mouth: {
    width: 16,
    height: 8,
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 8,
    borderWidth: 2,
    borderTopWidth: 0,
    borderColor: '#1A1A2E',
    backgroundColor: 'transparent',
  },
  blush: {
    position: 'absolute',
    width: 16,
    height: 10,
    backgroundColor: colors.accent.pink,
    borderRadius: 8,
    opacity: 0.7,
    top: '40%',
  },
  blushLeft: {
    left: 0,
  },
  blushRight: {
    right: 0,
  },
  earLeft: {
    position: 'absolute',
    top: -8,
    left: '20%',
    width: 20,
    height: 24,
    borderRadius: 4,
    borderWidth: 2,
    transform: [{ rotate: '-15deg' }],
  },
  earRight: {
    position: 'absolute',
    top: -8,
    right: '20%',
    width: 20,
    height: 24,
    borderRadius: 4,
    borderWidth: 2,
    transform: [{ rotate: '15deg' }],
  },
  nameContainer: {
    marginTop: 12,
    alignItems: 'center',
  },
});

export default BeastSprite;

