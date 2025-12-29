/**
 * Personality Quiz Screen
 * Determines which starter beasts the user can choose from
 */

import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, Pressable } from 'react-native';
import { router } from 'expo-router';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import { CloudBackground, Y2KWindow, Y2KButton, PixelText, Y2KCard } from '@/components/ui';
import { colors, spacing, animations } from '@/theme';
import { useStore } from '@/lib/store';
import type { PersonalityType } from '@/types/database';

interface Question {
  id: number;
  text: string;
  answers: {
    text: string;
    type: PersonalityType;
  }[];
}

const QUESTIONS: Question[] = [
  {
    id: 1,
    text: "You find a mysterious path in the forest. What do you do?",
    answers: [
      { text: "Charge ahead without hesitation!", type: 'brave' },
      { text: "Observe carefully before proceeding", type: 'calm' },
      { text: "Investigate what made this path", type: 'curious' },
    ],
  },
  {
    id: 2,
    text: "A wild beast blocks your way. How do you react?",
    answers: [
      { text: "Stand your ground and face it!", type: 'brave' },
      { text: "Wait for it to move on its own", type: 'calm' },
      { text: "Try to understand why it's there", type: 'curious' },
    ],
  },
  {
    id: 3,
    text: "You have a free day. How do you spend it?",
    answers: [
      { text: "Seeking thrills and adventure!", type: 'brave' },
      { text: "Relaxing by water or nature", type: 'calm' },
      { text: "Learning something new", type: 'curious' },
    ],
  },
  {
    id: 4,
    text: "Your friend is in trouble. What's your approach?",
    answers: [
      { text: "Rush to help immediately!", type: 'brave' },
      { text: "Think of the best solution first", type: 'calm' },
      { text: "Ask questions to understand the problem", type: 'curious' },
    ],
  },
  {
    id: 5,
    text: "What draws you to train beasts?",
    answers: [
      { text: "The thrill of battle!", type: 'brave' },
      { text: "The bond and connection", type: 'calm' },
      { text: "Discovering their secrets", type: 'curious' },
    ],
  },
];

export default function PersonalityScreen() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<PersonalityType[]>([]);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const { updateProfile, fetchStarters } = useStore();

  const progress = useSharedValue(0);
  const questionOpacity = useSharedValue(1);

  const progressStyle = useAnimatedStyle(() => ({
    width: `${progress.value * 100}%`,
  }));

  const question = QUESTIONS[currentQuestion];
  const isLastQuestion = currentQuestion === QUESTIONS.length - 1;

  const handleSelectAnswer = (index: number, type: PersonalityType) => {
    setSelectedAnswer(index);
    
    // Animate selection
    setTimeout(() => {
      const newAnswers = [...answers, type];
      setAnswers(newAnswers);

      if (isLastQuestion) {
        // Calculate personality type
        const typeCounts: Record<PersonalityType, number> = {
          brave: 0,
          calm: 0,
          curious: 0,
        };
        newAnswers.forEach((t) => typeCounts[t]++);
        
        const personalityType = (Object.entries(typeCounts).reduce((a, b) =>
          a[1] > b[1] ? a : b
        )[0] as PersonalityType);

        // Save personality and navigate
        handleComplete(personalityType);
      } else {
        // Animate to next question
        questionOpacity.value = withSequence(
          withTiming(0, { duration: 200 }),
          withTiming(1, { duration: 200 })
        );
        
        setTimeout(() => {
          setCurrentQuestion(currentQuestion + 1);
          setSelectedAnswer(null);
          progress.value = withSpring((currentQuestion + 1) / QUESTIONS.length);
        }, 200);
      }
    }, 300);
  };

  const handleComplete = async (personalityType: PersonalityType) => {
    try {
      await updateProfile({ personality_type: personalityType });
      await fetchStarters(personalityType);
      router.push('/(onboarding)/starter');
    } catch (error) {
      console.error('Error saving personality:', error);
    }
  };

  return (
    <CloudBackground variant="sunset">
      <View style={styles.container}>
        <View style={styles.header}>
          <PixelText size="lg" color={colors.ui.white} align="center">
            PERSONALITY TEST
          </PixelText>
          <PixelText size="xs" color={colors.accent.tealLight} align="center" style={styles.subtitle}>
            Question {currentQuestion + 1} of {QUESTIONS.length}
          </PixelText>

          {/* Progress bar */}
          <View style={styles.progressContainer}>
            <View style={styles.progressBg}>
              <Animated.View style={[styles.progressFill, progressStyle]} />
            </View>
          </View>
        </View>

        <ScrollView
          style={styles.content}
          contentContainerStyle={styles.contentContainer}
          showsVerticalScrollIndicator={false}
        >
          <Y2KWindow title={`Q${currentQuestion + 1}`} style={styles.questionWindow}>
            <PixelText
              variant="body"
              size="lg"
              color={colors.ui.black}
              align="center"
              style={styles.questionText}
            >
              {question.text}
            </PixelText>
          </Y2KWindow>

          <View style={styles.answers}>
            {question.answers.map((answer, index) => (
              <AnswerCard
                key={index}
                text={answer.text}
                index={index}
                selected={selectedAnswer === index}
                onPress={() => handleSelectAnswer(index, answer.type)}
                type={answer.type}
              />
            ))}
          </View>
        </ScrollView>
      </View>
    </CloudBackground>
  );
}

interface AnswerCardProps {
  text: string;
  index: number;
  selected: boolean;
  onPress: () => void;
  type: PersonalityType;
}

const AnswerCard: React.FC<AnswerCardProps> = ({ text, index, selected, onPress, type }) => {
  const scale = useSharedValue(1);

  const typeColors: Record<PersonalityType, string> = {
    brave: colors.accent.orange,
    calm: colors.accent.teal,
    curious: colors.accent.green,
  };

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePress = () => {
    scale.value = withSequence(
      withSpring(0.95, animations.spring.snappy),
      withSpring(1.05, animations.spring.bouncy),
      withSpring(1, animations.spring.gentle)
    );
    onPress();
  };

  const labels = ['A', 'B', 'C'];

  return (
    <Pressable onPress={handlePress} disabled={selected}>
      <Animated.View style={animatedStyle}>
        <Y2KCard
          variant="default"
          style={[
            styles.answerCard,
            selected && { borderColor: typeColors[type], borderWidth: 4 },
          ]}
          glowColor={selected ? typeColors[type] : undefined}
        >
          <View style={styles.answerContent}>
            <View style={[styles.answerLabel, { backgroundColor: typeColors[type] }]}>
              <PixelText size="sm" color={colors.ui.white}>
                {labels[index]}
              </PixelText>
            </View>
            <PixelText variant="body" size="md" color={colors.ui.black} style={styles.answerText}>
              {text}
            </PixelText>
          </View>
        </Y2KCard>
      </Animated.View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: spacing.xxxl,
  },
  header: {
    paddingHorizontal: spacing.screen.horizontal,
    marginBottom: spacing.lg,
  },
  subtitle: {
    marginTop: spacing.xs,
  },
  progressContainer: {
    marginTop: spacing.lg,
  },
  progressBg: {
    height: 12,
    backgroundColor: colors.ui.darkBlue,
    borderRadius: spacing.radius.sm,
    borderWidth: 2,
    borderColor: colors.chrome.shadow,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.accent.teal,
    borderRadius: spacing.radius.sm,
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    padding: spacing.screen.horizontal,
  },
  questionWindow: {
    marginBottom: spacing.xl,
  },
  questionText: {
    paddingVertical: spacing.md,
  },
  answers: {
    gap: spacing.md,
  },
  answerCard: {
    marginBottom: spacing.sm,
  },
  answerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.sm,
  },
  answerLabel: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  answerText: {
    flex: 1,
  },
});

