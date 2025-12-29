/**
 * Y2KProgressBar - Chunky segmented progress bar with glow
 * For XP, HP, and step progress
 */

import React, { useEffect } from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import { colors, fonts, spacing, animations } from '@/theme';

interface Y2KProgressBarProps {
  value: number;
  maxValue: number;
  label?: string;
  showValue?: boolean;
  variant?: 'hp' | 'xp' | 'steps' | 'default';
  size?: 'sm' | 'md' | 'lg';
  animated?: boolean;
  style?: ViewStyle;
}

const variantColors = {
  hp: {
    fill: colors.accent.pink,
    fillLight: colors.accent.pinkLight,
    glow: colors.accent.pink,
  },
  xp: {
    fill: colors.accent.teal,
    fillLight: colors.accent.tealLight,
    glow: colors.accent.teal,
  },
  steps: {
    fill: colors.accent.green,
    fillLight: colors.accent.greenLight,
    glow: colors.accent.green,
  },
  default: {
    fill: colors.sky.medium,
    fillLight: colors.sky.light,
    glow: colors.sky.medium,
  },
};

const sizeStyles = {
  sm: { height: 12, segments: 10, fontSize: fonts.sizes.xs },
  md: { height: 20, segments: 10, fontSize: fonts.sizes.sm },
  lg: { height: 28, segments: 15, fontSize: fonts.sizes.md },
};

export const Y2KProgressBar: React.FC<Y2KProgressBarProps> = ({
  value,
  maxValue,
  label,
  showValue = true,
  variant = 'default',
  size = 'md',
  animated = true,
  style,
}) => {
  const progress = Math.min(Math.max(value / maxValue, 0), 1);
  const colorScheme = variantColors[variant];
  const sizeScheme = sizeStyles[size];

  const animatedProgress = useSharedValue(0);
  const glowOpacity = useSharedValue(0.5);

  useEffect(() => {
    if (animated) {
      animatedProgress.value = withSpring(progress, animations.spring.bouncy);
      glowOpacity.value = withRepeat(
        withSequence(
          withTiming(0.8, { duration: 1000 }),
          withTiming(0.4, { duration: 1000 })
        ),
        -1,
        true
      );
    } else {
      animatedProgress.value = progress;
    }
  }, [progress, animated]);

  const animatedFillStyle = useAnimatedStyle(() => ({
    width: `${animatedProgress.value * 100}%`,
  }));

  const animatedGlowStyle = useAnimatedStyle(() => ({
    opacity: glowOpacity.value,
  }));

  // Generate segments
  const segments = Array.from({ length: sizeScheme.segments }, (_, i) => i);

  return (
    <View style={[styles.container, style]}>
      {label && (
        <Text style={[styles.label, { fontSize: sizeScheme.fontSize }]}>{label}</Text>
      )}
      
      <View style={styles.barContainer}>
        {/* Background */}
        <View
          style={[
            styles.background,
            { height: sizeScheme.height, borderRadius: spacing.radius.sm },
          ]}
        >
          {/* Segment lines */}
          {segments.map((i) => (
            <View
              key={i}
              style={[
                styles.segment,
                {
                  left: `${((i + 1) / sizeScheme.segments) * 100}%`,
                  height: sizeScheme.height,
                },
              ]}
            />
          ))}

          {/* Fill */}
          <Animated.View
            style={[
              styles.fill,
              animatedFillStyle,
              {
                height: sizeScheme.height,
                backgroundColor: colorScheme.fill,
                borderRadius: spacing.radius.sm,
              },
            ]}
          >
            {/* Highlight */}
            <View
              style={[
                styles.fillHighlight,
                { backgroundColor: colorScheme.fillLight },
              ]}
            />
            
            {/* Glow effect */}
            <Animated.View
              style={[
                styles.glow,
                animatedGlowStyle,
                { backgroundColor: colorScheme.glow },
              ]}
            />
          </Animated.View>
        </View>

        {/* Value text */}
        {showValue && (
          <Text style={[styles.valueText, { fontSize: sizeScheme.fontSize }]}>
            {Math.floor(value)}/{maxValue}
          </Text>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  label: {
    fontFamily: fonts.families.pixel,
    color: colors.ui.white,
    marginBottom: spacing.xs,
    textTransform: 'uppercase',
  },
  barContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  background: {
    flex: 1,
    backgroundColor: colors.ui.darkBlue,
    borderWidth: spacing.border.medium,
    borderColor: colors.chrome.shadow,
    overflow: 'hidden',
    position: 'relative',
  },
  segment: {
    position: 'absolute',
    top: 0,
    width: 2,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    zIndex: 2,
  },
  fill: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    overflow: 'hidden',
  },
  fillHighlight: {
    position: 'absolute',
    top: 2,
    left: 4,
    right: 4,
    height: '30%',
    borderRadius: 2,
    opacity: 0.5,
  },
  glow: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  valueText: {
    fontFamily: fonts.families.pixel,
    color: colors.ui.white,
    marginLeft: spacing.sm,
    minWidth: 70,
    textAlign: 'right',
  },
});

export default Y2KProgressBar;

