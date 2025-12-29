/**
 * Register Screen - Y2K styled registration
 */

import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  Alert,
  ScrollView,
  Pressable,
} from 'react-native';
import { router } from 'expo-router';
import { CloudBackground, Y2KWindow, Y2KButton, PixelText, PixelBody } from '@/components/ui';
import { colors, fonts, spacing } from '@/theme';
import { signUp } from '@/lib/supabase';
import { useStore } from '@/lib/store';

export default function RegisterScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [username, setUsername] = useState('');
  const [loading, setLoading] = useState(false);
  const { setUser } = useStore();

  const handleRegister = async () => {
    if (!email || !password || !confirmPassword || !username) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert('Error', 'Passwords do not match');
      return;
    }

    if (password.length < 6) {
      Alert.alert('Error', 'Password must be at least 6 characters');
      return;
    }

    setLoading(true);
    try {
      const { user } = await signUp(email, password);
      if (user) {
        setUser({ id: user.id, email: user.email || '' });
        // Navigate to onboarding
        router.replace('/(onboarding)/personality');
      } else {
        Alert.alert('Registration Issue', 'Account may have been created. Check your email or try logging in.');
      }
    } catch (error: unknown) {
      const errorMessage = error instanceof Error ? error.message : 'Registration failed';
      Alert.alert('Registration Failed', errorMessage);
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
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.logoContainer}>
            <PixelText size="title" color={colors.ui.white} align="center">
              NEW TRAINER
            </PixelText>
            <PixelText size="xs" color={colors.accent.tealLight} align="center" style={styles.tagline}>
              BEGIN YOUR ADVENTURE!
            </PixelText>
          </View>

          <Y2KWindow title="REGISTER" style={styles.window}>
            <View style={styles.form}>
              <View style={styles.inputGroup}>
                <PixelText size="xs" color={colors.ui.black}>
                  TRAINER NAME
                </PixelText>
                <TextInput
                  style={styles.input}
                  value={username}
                  onChangeText={setUsername}
                  placeholder="CoolTrainer99"
                  placeholderTextColor={colors.chrome.shadow}
                  autoCapitalize="none"
                  autoComplete="username"
                />
              </View>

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
                  autoComplete="new-password"
                />
              </View>

              <View style={styles.inputGroup}>
                <PixelText size="xs" color={colors.ui.black}>
                  CONFIRM PASSWORD
                </PixelText>
                <TextInput
                  style={styles.input}
                  value={confirmPassword}
                  onChangeText={setConfirmPassword}
                  placeholder="••••••••"
                  placeholderTextColor={colors.chrome.shadow}
                  secureTextEntry
                  autoComplete="new-password"
                />
              </View>

              <Y2KButton
                onPress={handleRegister}
                variant="fire"
                size="lg"
                disabled={loading}
                style={styles.button}
              >
                {loading ? 'CREATING...' : 'CREATE ACCOUNT'}
              </Y2KButton>
            </View>
          </Y2KWindow>

          <View style={styles.footer}>
            <PixelBody color={colors.ui.white} align="center">
              Already a trainer?{' '}
            </PixelBody>
            <Pressable onPress={() => router.push('/(auth)/login')}>
              <PixelText
                variant="body"
                size="md"
                color={colors.accent.orange}
                style={styles.link}
              >
                Login here!
              </PixelText>
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </CloudBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: spacing.screen.horizontal,
    paddingVertical: spacing.xxl,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: spacing.xl,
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
    marginBottom: spacing.md,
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

