import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { theme } from '../theme/theme';
import { Press } from '../components/Press';
import { FloatingBlobs } from '../components/FloatingBlobs';
import { useApp } from '../context/AppContext';
import { getStoryById, STORIES, storiesForAge, type Story } from '../data/stories';
import type { RootStackParamList } from '../navigation/types';

const REFLECTIONS: Record<string, { question: string; options: string[]; correct: number }> = {
  'honest-woodcutter': {
    question: 'Why did the water spirit give him all three axes?',
    options: ['He told the truth', 'He jumped in the river'],
    correct: 0,
  },
  'thirsty-crow': {
    question: 'How did the clever crow reach the water?',
    options: ['Dropped pebbles in the pitcher', 'Pushed the pitcher over'],
    correct: 0,
  },
  'tortoise-and-hare': {
    question: 'How did the tortoise win the race?',
    options: ['Ran faster at the start', 'Kept going steadily without stopping'],
    correct: 1,
  },
  'lion-and-mouse': {
    question: 'How did the tiny mouse help the mighty lion?',
    options: ['Chewed the ropes of the net', 'Scared the hunters away'],
    correct: 0,
  },
  'boy-who-cried-wolf': {
    question: 'Why did no one come when the real wolf appeared?',
    options: ['They thought he was tricking them again', 'They could not hear him'],
    correct: 0,
  },
  'ant-and-grasshopper': {
    question: 'What was the ant doing all summer?',
    options: ['Working and saving food for winter', 'Sleeping in the sunshine'],
    correct: 0,
  },
  'fox-and-grapes': {
    question: 'Why did the fox say the grapes were sour?',
    options: ['He tasted one', 'He could not reach them'],
    correct: 1,
  },
  'wolf-in-sheeps-clothing': {
    question: 'What did the shepherd teach us about costumes?',
    options: ['Look closely; appearances can deceive', 'Sheep love wolves'],
    correct: 0,
  },
  'golden-goose': {
    question: 'What happened when the countryman grew too greedy?',
    options: ['He lost his wonderful goose and eggs', 'He found even more gold'],
    correct: 0,
  },
  'bundle-of-sticks': {
    question: 'What did the father teach his sons?',
    options: ['Together we are strong; apart we break', 'Fighting makes you stronger'],
    correct: 0,
  },
};

type Props = NativeStackScreenProps<RootStackParamList, 'Complete'>;

export const CompleteScreen = ({ route, navigation }: Props) => {
  const storyId = route.params?.storyId;
  const story = storyId ? getStoryById(storyId) : undefined;
  const { age, markRead, readStoryIds, clearPageIndex } = useApp();

  const reflection = storyId ? REFLECTIONS[storyId] : undefined;
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [answeredCorrectly, setAnsweredCorrectly] = useState(false);

  const pop = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (!storyId) return;
    markRead(storyId);
    clearPageIndex(storyId);
    Animated.spring(pop, {
      toValue: 1,
      useNativeDriver: true,
      friction: 5,
      tension: 80,
    }).start();
  }, [storyId]);

  if (!story) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.subtitle}>Story not found.</Text>
        <Press style={styles.secondaryBtn} onPress={() => navigation.popToTop()} accessibilityLabel="Back to home">
          <Text style={styles.secondaryText}>Back to Home</Text>
        </Press>
      </SafeAreaView>
    );
  }

  const pool = storiesForAge(age);
  const suggestion: Story =
    pool.find((s) => s.id !== storyId && s.theme === story.theme && !readStoryIds.includes(s.id)) ??
    pool.find((s) => s.id !== storyId && !readStoryIds.includes(s.id)) ??
    STORIES.find((s) => s.id !== storyId) ??
    story;

  const scale = pop.interpolate({ inputRange: [0, 1], outputRange: [0.4, 1] });

  // markRead commits after this render, so count this story now to avoid an
  // off-by-one flash on first paint.
  const finishedCount = readStoryIds.includes(storyId)
    ? readStoryIds.length
    : readStoryIds.length + 1;

  const handleSelectOption = (idx: number) => {
    setSelectedOption(idx);
    if (reflection && idx === reflection.correct) {
      setAnsweredCorrectly(true);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <FloatingBlobs />
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Animated.View style={[styles.medal, { transform: [{ scale }] }]}>
          <LinearGradient colors={[theme.colors.sun, '#F0A93C']} style={styles.medalInner}>
            <Text style={styles.medalEmoji}>🌟</Text>
          </LinearGradient>
        </Animated.View>

        <Text style={styles.title}>Great job!</Text>
        <Text style={styles.subtitle}>You finished “{story.title}”.</Text>

        {/* Active Scaffolding: Reflection / Comprehension Check */}
        {reflection && (
          <View style={styles.reflectionCard}>
            <Text style={styles.reflectionLabel}>QUICK QUESTION</Text>
            <Text style={styles.reflectionQuestion}>{reflection.question}</Text>

            <View style={styles.optionsList}>
              {reflection.options.map((opt, i) => {
                const isSelected = selectedOption === i;
                const isCorrect = i === reflection.correct;
                let btnStyle = styles.optionBtn;

                if (isSelected) {
                  btnStyle = isCorrect ? styles.optionCorrect : styles.optionWrong;
                }

                return (
                  <TouchableOpacity
                    key={i}
                    style={btnStyle}
                    onPress={() => handleSelectOption(i)}
                    activeOpacity={0.85}
                    accessibilityRole="button"
                    accessibilityLabel={opt}
                  >
                    <Text style={styles.optionText}>{opt}</Text>
                    {isSelected && isCorrect && <Text style={styles.checkEmoji}>🎉</Text>}
                  </TouchableOpacity>
                );
              })}
            </View>

            {answeredCorrectly && (
              <Text style={styles.feedbackText}>Wonderful job! You understood the story!</Text>
            )}
          </View>
        )}

        <View style={styles.lessonCard}>
          <Text style={styles.lessonLabel}>WHAT WE LEARNED</Text>
          <Text style={styles.lessonText}>“{story.lesson}”</Text>
        </View>

        <View style={styles.badgeRow}>
          <View style={styles.badgePill}>
            <Text style={styles.badgePillText}>🏅 {finishedCount} finished</Text>
          </View>
          <View style={styles.badgePill}>
            <Text style={styles.badgePillText}>💛 {story.theme}</Text>
          </View>
        </View>

        <View style={styles.footerButtons}>
          <Press
            style={styles.primaryWrap}
            onPress={() => navigation.replace('StoryDetail', { storyId: suggestion.id })}
            squish={0.96}
            accessibilityLabel={`Read ${suggestion.title}`}
          >
            <LinearGradient
              colors={[theme.colors.primary, theme.colors.primaryDark]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.primaryBtn}
            >
              <Text style={styles.primaryText}>Read “{suggestion.title}”</Text>
            </LinearGradient>
          </Press>

          <Press
            style={styles.secondaryBtn}
            onPress={() => navigation.popToTop()}
            squish={0.97}
            accessibilityLabel="Back to home"
          >
            <Text style={styles.secondaryText}>Back to Home</Text>
          </Press>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.background },
  scrollContent: {
    alignItems: 'center',
    paddingHorizontal: theme.spacing.xl,
    paddingTop: theme.spacing.xl,
    paddingBottom: 50,
  },
  medal: { marginBottom: theme.spacing.lg, ...theme.shadows.lifted, borderRadius: 70 },
  medalInner: {
    width: 120,
    height: 120,
    borderRadius: 60,
    alignItems: 'center',
    justifyContent: 'center',
  },
  medalEmoji: { fontSize: 60 },
  title: { fontFamily: theme.fonts.displayBold, fontSize: 32, color: theme.colors.text },
  subtitle: {
    fontFamily: theme.fonts.body,
    fontSize: 16,
    color: theme.colors.textSecondary,
    marginTop: 4,
    marginBottom: theme.spacing.lg,
    textAlign: 'center',
  },
  reflectionCard: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.lg,
    padding: theme.spacing.lg,
    width: '100%',
    marginBottom: theme.spacing.md,
    ...theme.shadows.soft,
  },
  reflectionLabel: {
    fontFamily: theme.fonts.bodyBold,
    fontSize: 12,
    letterSpacing: 1,
    color: theme.colors.secondary,
    marginBottom: 6,
  },
  reflectionQuestion: {
    fontFamily: theme.fonts.displayBold,
    fontSize: 18,
    lineHeight: 25,
    color: theme.colors.text,
    marginBottom: theme.spacing.md,
  },
  optionsList: { gap: 10 },
  optionBtn: {
    paddingVertical: theme.spacing.md,
    paddingHorizontal: theme.spacing.md,
    borderRadius: theme.radius.md,
    backgroundColor: theme.colors.surfaceSunken,
    borderWidth: 1.5,
    borderColor: theme.colors.border,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  optionCorrect: {
    paddingVertical: theme.spacing.md,
    paddingHorizontal: theme.spacing.md,
    borderRadius: theme.radius.md,
    backgroundColor: '#EAF8F1',
    borderWidth: 1.5,
    borderColor: theme.colors.success,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  optionWrong: {
    paddingVertical: theme.spacing.md,
    paddingHorizontal: theme.spacing.md,
    borderRadius: theme.radius.md,
    backgroundColor: '#FDF0F0',
    borderWidth: 1.5,
    borderColor: theme.colors.error,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  optionText: {
    fontFamily: theme.fonts.bodyBold,
    fontSize: 15,
    color: theme.colors.text,
    flex: 1,
  },
  checkEmoji: { fontSize: 18, marginLeft: 8 },
  feedbackText: {
    fontFamily: theme.fonts.bodyBold,
    fontSize: 14,
    color: theme.colors.success,
    marginTop: theme.spacing.sm,
    textAlign: 'center',
  },
  lessonCard: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.lg,
    padding: theme.spacing.lg,
    width: '100%',
    alignItems: 'center',
    ...theme.shadows.soft,
    marginBottom: theme.spacing.md,
  },
  lessonLabel: {
    fontFamily: theme.fonts.bodyBold,
    fontSize: 12,
    letterSpacing: 1,
    color: theme.colors.primary,
    marginBottom: 6,
  },
  lessonText: {
    fontFamily: theme.fonts.displayMedium,
    fontSize: 18,
    lineHeight: 26,
    color: theme.colors.text,
    textAlign: 'center',
  },
  badgeRow: { flexDirection: 'row', gap: theme.spacing.sm, marginBottom: theme.spacing.lg },
  badgePill: {
    backgroundColor: theme.colors.surfaceSunken,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: theme.radius.pill,
  },
  badgePillText: { fontFamily: theme.fonts.bodyBold, fontSize: 13, color: theme.colors.text },
  footerButtons: { width: '100%', gap: theme.spacing.sm },
  primaryWrap: { borderRadius: theme.radius.pill, ...theme.shadows.soft },
  primaryBtn: {
    paddingVertical: theme.spacing.lg,
    borderRadius: theme.radius.pill,
    alignItems: 'center',
  },
  primaryText: { fontFamily: theme.fonts.displayBold, fontSize: 17, color: '#fff' },
  secondaryBtn: { paddingVertical: theme.spacing.md, alignItems: 'center' },
  secondaryText: {
    fontFamily: theme.fonts.displayMedium,
    fontSize: 16,
    color: theme.colors.textSecondary,
  },
});
