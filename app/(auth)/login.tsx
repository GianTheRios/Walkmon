/**
 * Login Screen - Y2K styled authentication
 */

import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  Alert,
  Pressable,
} from 'react-native';
import { router } from 'expo-router';
import { CloudBackground, Y2KWindow, Y2KButton, PixelText, PixelBody } from '@/components/ui';
import { colors, fonts, spacing } from '@/theme';
import { signIn } from '@/lib/supabase';
import { useStore } from '@/lib/store';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { setUser, fetchProfile, fetchUserBeasts } = useStore();

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    setLoading(true);
    try {
      const { user } = await signIn(email, password);
      if (user) {
        setUser({ id: user.id, email: user.email || '' });
        await fetchProfile();
        await fetchUserBeasts();
        router.replace('/(tabs)');
      }
    } catch (error: unknown) {
      const errorMessage = error instanceof Error ? error.message : 'Login failed';
      Alert.alert('Login Failed', errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <CloudBackground>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.container}
      >
        <View style={styles.logoContainer}>
          <PixelText size="hero" color={colors.ui.white} align="center">
            WALKMON
          </PixelText>
          <PixelText size="sm" color={colors.accent.tealLight} align="center" style={styles.tagline}>
            WALK TO CATCH 'EM ALL!
          </PixelText>
        </View>

        <Y2KWindow title="LOGIN" style={styles.window}>
          <View style={styles.form}>
            <View style={styles.inputGroup}>
              <PixelText size="xs" color={colors.ui.black}>
                EMAIL
              </PixelText>
              <TextInput
                style={styles.input}
                value={email}
                onChangeText={setEmail}
                placeholder="trainer@walkmon.com"
                placeholderTextColor={colors.chrome.shadow}
                autoCapitalize="none"
                keyboardType="email-address"
                autoComplete="email"
              />
            </View>

            <View style={styles.inputGroup}>
              <PixelText size="xs" color={colors.ui.black}>
                PASSWORD
              </PixelText>
              <TextInput
                style={styles.input}
                value={password}
                onChangeText={setPassword}
                placeholder="••••••••"
                placeholderTextColor={colors.chrome.shadow}
                secureTextEntry
                autoComplete="password"
              />
            </View>

            <Y2KButton
              onPress={handleLogin}
              variant="primary"
              size="lg"
              disabled={loading}
              style={styles.button}
            >
              {loading ? 'LOADING...' : 'START JOURNEY'}
            </Y2KButton>
          </View>
        </Y2KWindow>

        <View style={styles.footer}>
          <PixelBody color={colors.ui.white} align="center">
            New trainer?{' '}
          </PixelBody>
          <Pressable onPress={() => router.push('/(auth)/register')}>
            <PixelText
              variant="body"
              size="md"
              color={colors.accent.orange}
              style={styles.link}
            >
              Register here!
            </PixelText>
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </CloudBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: spacing.screen.horizontal,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: spacing.xxl,
  },
  tagline: {
    marginTop: spacing.sm,
  },
  window: {
    marginHorizontal: spacing.md,
  },
  form: {
    paddingVertical: spacing.md,
  },
  inputGroup: {
    marginBottom: spacing.lg,
  },
  input: {
    backgroundColor: colors.ui.white,
    borderWidth: spacing.border.medium,
    borderColor: colors.chrome.shadow,
    borderRadius: spacing.radius.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    marginTop: spacing.xs,
    fontFamily: fonts.families.body,
    fontSize: fonts.sizes.lg,
    color: colors.ui.black,
  },
  button: {
    marginTop: spacing.md,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: spacing.xl,
  },
  link: {
    textDecorationLine: 'underline',
  },
});

