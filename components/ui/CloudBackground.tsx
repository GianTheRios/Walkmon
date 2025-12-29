/**
 * CloudBackground - Animated sky gradient with floating clouds
 * Y2K virtual pet aesthetic background
 */

import React, { useEffect } from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import { colors } from '@/theme';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

interface CloudProps {
  size: number;
  initialX: number;
  initialY: number;
  speed: number;
  opacity: number;
}

const Cloud: React.FC<CloudProps> = ({ size, initialX, initialY, speed, opacity }) => {
  const translateX = useSharedValue(initialX);

  useEffect(() => {
    translateX.value = withRepeat(
      withTiming(SCREEN_WIDTH + size, {
        duration: speed,
        easing: Easing.linear,
      }),
      -1,
      false
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }));

  return (
    <Animated.View
      style={[
        styles.cloud,
        animatedStyle,
        {
          top: initialY,
          width: size,
          height: size * 0.6,
          opacity,
        },
      ]}
    >
      {/* Cloud shape made of circles */}
      <View style={[styles.cloudCircle, { width: size * 0.5, height: size * 0.5, left: 0, bottom: 0 }]} />
      <View style={[styles.cloudCircle, { width: size * 0.6, height: size * 0.6, left: size * 0.25, bottom: size * 0.1 }]} />
      <View style={[styles.cloudCircle, { width: size * 0.5, height: size * 0.5, left: size * 0.5, bottom: 0 }]} />
      <View style={[styles.cloudCircle, { width: size * 0.35, height: size * 0.35, left: size * 0.15, bottom: size * 0.15 }]} />
      <View style={[styles.cloudCircle, { width: size * 0.4, height: size * 0.4, left: size * 0.45, bottom: size * 0.12 }]} />
    </Animated.View>
  );
};

interface CloudBackgroundProps {
  children?: React.ReactNode;
  variant?: 'day' | 'sunset' | 'night';
}

export const CloudBackground: React.FC<CloudBackgroundProps> = ({
  children,
  variant = 'day',
}) => {
  const gradientColors = {
    day: colors.gradients.sky,
    sunset: colors.gradients.sunset,
    night: colors.gradients.night,
  };

  const clouds = [
    { size: 80, initialX: -100, initialY: SCREEN_HEIGHT * 0.1, speed: 25000, opacity: 0.9 },
    { size: 60, initialX: -150, initialY: SCREEN_HEIGHT * 0.25, speed: 30000, opacity: 0.7 },
    { size: 100, initialX: -200, initialY: SCREEN_HEIGHT * 0.15, speed: 35000, opacity: 0.8 },
    { size: 50, initialX: -80, initialY: SCREEN_HEIGHT * 0.35, speed: 28000, opacity: 0.6 },
    { size: 70, initialX: -120, initialY: SCREEN_HEIGHT * 0.05, speed: 32000, opacity: 0.85 },
  ];

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={gradientColors[variant] as unknown as string[]}
        style={styles.gradient}
        start={{ x: 0.5, y: 0 }}
        end={{ x: 0.5, y: 1 }}
      />
      <View style={styles.cloudsContainer}>
        {clouds.map((cloud, index) => (
          <Cloud key={index} {...cloud} />
        ))}
      </View>
      <View style={styles.content}>{children}</View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    position: 'relative',
  },
  gradient: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  cloudsContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    overflow: 'hidden',
  },
  cloud: {
    position: 'absolute',
  },
  cloudCircle: {
    position: 'absolute',
    backgroundColor: colors.ui.white,
    borderRadius: 9999,
  },
  content: {
    flex: 1,
    zIndex: 10,
  },
});

export default CloudBackground;

