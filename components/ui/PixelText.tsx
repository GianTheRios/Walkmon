/**
 * PixelText - Retro typography component
 * Uses Y2K pixel fonts with proper styling
 */

import React from 'react';
import { Text, StyleSheet, TextStyle } from 'react-native';
import { colors, fonts } from '@/theme';

type TextVariant = 'pixel' | 'pixelAlt' | 'body' | 'bodyBold';
type TextSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'xxl' | 'title' | 'hero';

interface PixelTextProps {
  children: React.ReactNode;
  variant?: TextVariant;
  size?: TextSize;
  color?: string;
  align?: 'left' | 'center' | 'right';
  uppercase?: boolean;
  style?: TextStyle;
  numberOfLines?: number;
}

export const PixelText: React.FC<PixelTextProps> = ({
  children,
  variant = 'pixel',
  size = 'md',
  color = colors.ui.white,
  align = 'left',
  uppercase = false,
  style,
  numberOfLines,
}) => {
  const fontFamily = fonts.families[variant];
  const fontSize = fonts.sizes[size];

  return (
    <Text
      style={[
        styles.base,
        {
          fontFamily,
          fontSize,
          color,
          textAlign: align,
          textTransform: uppercase ? 'uppercase' : 'none',
        },
        style,
      ]}
      numberOfLines={numberOfLines}
    >
      {children}
    </Text>
  );
};

// Convenience components for common text styles
export const PixelTitle: React.FC<Omit<PixelTextProps, 'variant' | 'size'>> = (props) => (
  <PixelText {...props} variant="pixel" size="title" />
);

export const PixelHeading: React.FC<Omit<PixelTextProps, 'variant' | 'size'>> = (props) => (
  <PixelText {...props} variant="pixel" size="lg" />
);

export const PixelBody: React.FC<Omit<PixelTextProps, 'variant'>> = (props) => (
  <PixelText {...props} variant="body" size={props.size || 'md'} />
);

export const PixelLabel: React.FC<Omit<PixelTextProps, 'variant' | 'size'>> = (props) => (
  <PixelText {...props} variant="pixel" size="xs" uppercase />
);

const styles = StyleSheet.create({
  base: {
    // Text shadow for pixel fonts
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 0,
  },
});

export default PixelText;

