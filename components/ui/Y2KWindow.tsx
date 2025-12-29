/**
 * Y2KWindow - Retro window chrome frame
 * Classic Windows 95/98 era window with title bar
 */

import React from 'react';
import { View, Text, StyleSheet, Pressable, ViewStyle } from 'react-native';
import { colors, fonts, spacing } from '@/theme';

interface Y2KWindowProps {
  title: string;
  children: React.ReactNode;
  onClose?: () => void;
  onMinimize?: () => void;
  onMaximize?: () => void;
  showControls?: boolean;
  style?: ViewStyle;
  variant?: 'default' | 'dark' | 'accent';
}

export const Y2KWindow: React.FC<Y2KWindowProps> = ({
  title,
  children,
  onClose,
  onMinimize,
  onMaximize,
  showControls = true,
  style,
  variant = 'default',
}) => {
  const variantStyles = {
    default: {
      titleBar: colors.sky.dark,
      titleText: colors.ui.white,
      border: colors.chrome.silver,
      background: colors.ui.white,
    },
    dark: {
      titleBar: colors.ui.darkBlue,
      titleText: colors.ui.white,
      border: colors.chrome.shadow,
      background: colors.ui.black,
    },
    accent: {
      titleBar: colors.accent.orange,
      titleText: colors.ui.white,
      border: colors.accent.orangeLight,
      background: colors.ui.white,
    },
  };

  const scheme = variantStyles[variant];

  return (
    <View
      style={[
        styles.container,
        {
          borderColor: scheme.border,
          backgroundColor: scheme.background,
        },
        style,
      ]}
    >
      {/* Title bar */}
      <View style={[styles.titleBar, { backgroundColor: scheme.titleBar }]}>
        <View style={styles.titleLeft}>
          <View style={styles.icon}>
            <Text style={styles.iconText}>🐾</Text>
          </View>
          <Text style={[styles.titleText, { color: scheme.titleText }]} numberOfLines={1}>
            {title}
          </Text>
        </View>

        {showControls && (
          <View style={styles.controls}>
            {onMinimize && (
              <Pressable style={styles.controlButton} onPress={onMinimize}>
                <View style={[styles.controlButtonInner, styles.minimizeButton]}>
                  <View style={styles.minimizeLine} />
                </View>
              </Pressable>
            )}
            {onMaximize && (
              <Pressable style={styles.controlButton} onPress={onMaximize}>
                <View style={[styles.controlButtonInner, styles.maximizeButton]}>
                  <View style={styles.maximizeBox} />
                </View>
              </Pressable>
            )}
            {onClose && (
              <Pressable style={styles.controlButton} onPress={onClose}>
                <View style={[styles.controlButtonInner, styles.closeButton]}>
                  <Text style={styles.closeX}>×</Text>
                </View>
              </Pressable>
            )}
          </View>
        )}
      </View>

      {/* Content area */}
      <View style={styles.content}>{children}</View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: spacing.radius.sm,
    borderWidth: spacing.border.thick,
    overflow: 'hidden',
    shadowColor: colors.ui.black,
    shadowOffset: { width: 4, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 0,
    elevation: 8,
  },
  titleBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    minHeight: 28,
  },
  titleLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  icon: {
    marginRight: spacing.xs,
  },
  iconText: {
    fontSize: 12,
  },
  titleText: {
    fontFamily: fonts.families.pixel,
    fontSize: fonts.sizes.xs,
    flex: 1,
  },
  controls: {
    flexDirection: 'row',
    gap: spacing.xxs,
  },
  controlButton: {
    padding: 2,
  },
  controlButtonInner: {
    width: 18,
    height: 18,
    borderRadius: 2,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderTopColor: colors.chrome.highlight,
    borderLeftColor: colors.chrome.highlight,
    borderBottomColor: colors.chrome.shadow,
    borderRightColor: colors.chrome.shadow,
  },
  minimizeButton: {
    backgroundColor: colors.chrome.silver,
  },
  minimizeLine: {
    width: 8,
    height: 2,
    backgroundColor: colors.ui.black,
    marginTop: 6,
  },
  maximizeButton: {
    backgroundColor: colors.chrome.silver,
  },
  maximizeBox: {
    width: 10,
    height: 8,
    borderWidth: 2,
    borderColor: colors.ui.black,
  },
  closeButton: {
    backgroundColor: colors.ui.error,
  },
  closeX: {
    color: colors.ui.white,
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: -2,
  },
  content: {
    padding: spacing.windowPadding.horizontal,
  },
});

export default Y2KWindow;

