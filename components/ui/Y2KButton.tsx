/**
 * Y2KButton - Chunky beveled button with 3D press effect
 * Inspired by Y2K era virtual pet interfaces
 */

import React from 'react';
import { StyleSheet, Pressable, View, Text, ViewStyle, TextStyle } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';
import { colors, fonts, spacing, animations } from '@/theme';
import { lightTap } from '@/lib/haptics';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

type ButtonVariant = 'primary' | 'secondary' | 'fire' | 'water' | 'nature' | 'ghost';
type ButtonSize = 'sm' | 'md' | 'lg';

interface Y2KButtonProps {
  children: React.ReactNode;
  onPress?: () => void;
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: React.ReactNode;
  disabled?: boolean;
  style?: ViewStyle;
  textStyle?: TextStyle;
}

const variantColors: Record<ButtonVariant, { bg: string; highlight: string; shadow: string; text: string }> = {
  primary: {
    bg: colors.accent.teal,
    highlight: colors.accent.tealLight,
    shadow: '#2A9D8F',
    text: colors.ui.white,
  },
  secondary: {
    bg: colors.chrome.silver,
    highlight: colors.chrome.highlight,
    shadow: colors.chrome.shadow,
    text: colors.ui.black,
  },
  fire: {
    bg: colors.accent.orange,
    highlight: colors.accent.orangeLight,
    shadow: '#E07830',
    text: colors.ui.white,
  },
  water: {
    bg: colors.sky.medium,
    highlight: colors.sky.light,
    shadow: colors.sky.dark,
    text: colors.ui.white,
  },
  nature: {
    bg: colors.accent.green,
    highlight: colors.accent.greenLight,
    shadow: '#5C8A30',
    text: colors.ui.white,
  },
  ghost: {
    bg: 'transparent',
    highlight: 'transparent',
    shadow: 'transparent',
    text: colors.ui.white,
  },
};

const sizeStyles: Record<ButtonSize, { paddingH: number; paddingV: number; fontSize: number; borderWidth: number }> = {
  sm: { paddingH: 12, paddingV: 8, fontSize: fonts.sizes.xs, borderWidth: 2 },
  md: { paddingH: 20, paddingV: 12, fontSize: fonts.sizes.sm, borderWidth: 3 },
  lg: { paddingH: 28, paddingV: 16, fontSize: fonts.sizes.md, borderWidth: 4 },
};

export const Y2KButton: React.FC<Y2KButtonProps> = ({
  children,
  onPress,
  variant = 'primary',
  size = 'md',
  icon,
  disabled = false,
  style,
  textStyle,
}) => {
  const pressed = useSharedValue(0);
  const colorScheme = variantColors[variant];
  const sizeScheme = sizeStyles[size];

  const animatedButtonStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: pressed.value * animations.buttonPress.depth }],
  }));

  const animatedShadowStyle = useAnimatedStyle(() => ({
    height: animations.buttonPress.depth * (1 - pressed.value) + 1,
  }));

  const handlePressIn = () => {
    pressed.value = withSpring(1, animations.spring.snappy);
    lightTap();
  };

  const handlePressOut = () => {
    pressed.value = withSpring(0, animations.spring.bouncy);
  };

  return (
    <View style={[styles.container, style]}>
      {/* Shadow/depth layer */}
      <Animated.View
        style={[
          styles.shadow,
          animatedShadowStyle,
          {
            backgroundColor: colorScheme.shadow,
            borderRadius: spacing.radius.md,
          },
        ]}
      />
      
      {/* Main button */}
      <AnimatedPressable
        onPress={disabled ? undefined : onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        style={[
          styles.button,
          animatedButtonStyle,
          {
            backgroundColor: colorScheme.bg,
            borderRadius: spacing.radius.md,
            borderWidth: sizeScheme.borderWidth,
            borderColor: colorScheme.highlight,
            borderBottomColor: colorScheme.shadow,
            borderRightColor: colorScheme.shadow,
            paddingHorizontal: sizeScheme.paddingH,
            paddingVertical: sizeScheme.paddingV,
            opacity: disabled ? 0.5 : 1,
          },
        ]}
      >
        {/* Highlight shine */}
        <View style={[styles.shine, { borderRadius: spacing.radius.sm }]} />
        
        <View style={styles.content}>
          {icon && <View style={styles.icon}>{icon}</View>}
          <Text
            style={[
              styles.text,
              {
                color: colorScheme.text,
                fontSize: sizeScheme.fontSize,
              },
              textStyle,
            ]}
          >
            {children}
          </Text>
        </View>
      </AnimatedPressable>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'relative',
  },
  shadow: {
    position: 'absolute',
    bottom: 0,
    left: 2,
    right: 2,
  },
  button: {
    position: 'relative',
    overflow: 'hidden',
  },
  shine: {
    position: 'absolute',
    top: 2,
    left: 4,
    right: 4,
    height: '30%',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    marginRight: spacing.sm,
  },
  text: {
    fontFamily: fonts.families.pixel,
    textAlign: 'center',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
});

export default Y2KButton;

