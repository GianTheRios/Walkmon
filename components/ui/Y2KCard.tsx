/**
 * Y2KCard - Polaroid-style card with soft shadows
 * For displaying beasts, items, and other content
 */

import React from 'react';
import { View, StyleSheet, ViewStyle, Pressable } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';
import { colors, spacing, animations } from '@/theme';

interface Y2KCardProps {
  children: React.ReactNode;
  onPress?: () => void;
  style?: ViewStyle;
  rotation?: number;
  variant?: 'default' | 'polaroid' | 'beast' | 'item';
  glowColor?: string;
}

export const Y2KCard: React.FC<Y2KCardProps> = ({
  children,
  onPress,
  style,
  rotation = 0,
  variant = 'default',
  glowColor,
}) => {
  const scale = useSharedValue(1);
  const rotate = useSharedValue(rotation);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { scale: scale.value },
      { rotate: `${rotate.value}deg` },
    ],
  }));

  const handlePressIn = () => {
    scale.value = withSpring(0.95, animations.spring.snappy);
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, animations.spring.bouncy);
  };

  const variantStyles = {
    default: {
      backgroundColor: colors.ui.white,
      borderColor: colors.chrome.silver,
      borderWidth: spacing.border.medium,
    },
    polaroid: {
      backgroundColor: colors.ui.white,
      borderColor: colors.chrome.silver,
      borderWidth: spacing.border.medium,
      paddingBottom: spacing.xl,
    },
    beast: {
      backgroundColor: colors.ui.white,
      borderColor: colors.accent.teal,
      borderWidth: spacing.border.thick,
    },
    item: {
      backgroundColor: '#FFFDE7',
      borderColor: colors.accent.orange,
      borderWidth: spacing.border.medium,
    },
  };

  const cardStyle = variantStyles[variant];

  const CardContent = (
    <Animated.View
      style={[
        styles.container,
        {
          backgroundColor: cardStyle.backgroundColor,
          borderColor: cardStyle.borderColor,
          borderWidth: cardStyle.borderWidth,
          paddingBottom: variant === 'polaroid' ? spacing.xl : spacing.cardPadding.vertical,
        },
        glowColor && {
          shadowColor: glowColor,
          shadowOpacity: 0.6,
          shadowRadius: 12,
        },
        animatedStyle,
        style,
      ]}
    >
      {/* Top shine effect */}
      <View style={styles.shine} />
      
      {/* Content */}
      <View style={styles.content}>{children}</View>
    </Animated.View>
  );

  if (onPress) {
    return (
      <Pressable onPress={onPress} onPressIn={handlePressIn} onPressOut={handlePressOut}>
        {CardContent}
      </Pressable>
    );
  }

  return CardContent;
};

const styles = StyleSheet.create({
  container: {
    borderRadius: spacing.radius.md,
    padding: spacing.cardPadding.horizontal,
    shadowColor: colors.ui.black,
    shadowOffset: { width: 3, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 0,
    elevation: 4,
    position: 'relative',
    overflow: 'hidden',
  },
  shine: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.4)',
  },
  content: {
    position: 'relative',
    zIndex: 1,
  },
});

export default Y2KCard;

