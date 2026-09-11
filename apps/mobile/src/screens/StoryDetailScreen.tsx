import React from 'react';
import { View, Text, StyleSheet, ImageBackground, ScrollView, Dimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { theme } from '../theme/theme';
import { Press } from '../components/Press';
import { getStoryById } from '../data/stories';
import { coverFor } from '../data/illustrations';
import type { RootStackParamList } from '../navigation/types';

const { width } = Dimensions.get('window');

type Props = NativeStackScreenProps<RootStackParamList, 'StoryDetail'>;

export const StoryDetailScreen = ({ route, navigation }: Props) => {
  const insets = useSafeAreaInsets();
  const storyId = route.params?.storyId;
  const story = storyId ? getStoryById(storyId) : undefined;

  if (!story) {
    return (
      <View style={styles.missing}>
        <Text style={styles.missingText}>Story not found.</Text>
        <Press style={styles.backBtn} onPress={() => navigation.goBack()} accessibilityLabel="Go back">
          <Text style={styles.backIcon}>←</Text>
        </Press>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView bounces={false} showsVerticalScrollIndicator={false}>
        <ImageBackground
          source={coverFor(story.cover)}
          style={styles.hero}
          accessibilityLabel={`${story.title} illustration`}
        >
          <LinearGradient
            colors={['rgba(58,46,42,0.25)', 'transparent', theme.colors.background]}
            style={[styles.heroScrim, { paddingTop: insets.top + 8 }]}
          >
            <Press
              style={styles.backBtn}
              onPress={() => navigation.goBack()}
              squish={0.9}
              accessibilityLabel="Go back"
            >
              <Text style={styles.backIcon}>←</Text>
            </Press>
          </LinearGradient>
        </ImageBackground>

        <View style={styles.content}>
          <View style={[styles.themeChip, { backgroundColor: story.gradient[0] + '2E' }]}>
            <Text style={[styles.themeChipText, { color: story.accent }]}>{story.theme}</Text>
          </View>

          <Text style={styles.title} accessibilityRole="header">
            {story.title}
          </Text>

          <View style={styles.metaRow}>
            <View style={styles.metaPill}>
              <Text style={styles.metaText}>{story.readingTimeMinutes} min</Text>
            </View>
            <View style={styles.metaPill}>
              <Text style={styles.metaText}>
                Ages {story.ageMin}–{story.ageMax}
              </Text>
            </View>
          </View>

          <Text style={styles.description}>{story.shortDescription}</Text>

          <View style={styles.moralCard}>
            <Text style={styles.moralLabel}>THE LESSON</Text>
            <Text style={styles.moralText}>“{story.moral}”</Text>
          </View>
        </View>
      </ScrollView>

      <View style={[styles.actionBar, { paddingBottom: Math.max(insets.bottom, theme.spacing.lg) }]}>
        <Press
          style={styles.readBtnWrap}
          onPress={() => navigation.navigate('StoryReader', { storyId: story.id, mode: 'read' })}
          squish={0.96}
          accessibilityLabel={`Read ${story.title}`}
        >
          <LinearGradient
            colors={[theme.colors.primary, theme.colors.primaryDark]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.readBtn}
          >
            <Text style={styles.readBtnText}>Read</Text>
          </LinearGradient>
        </Press>
        <Press
          style={styles.listenBtn}
          onPress={() => navigation.navigate('StoryReader', { storyId: story.id, mode: 'listen' })}
          squish={0.96}
          accessibilityLabel={`Listen to ${story.title}`}
        >
          <Text style={[styles.listenBtnText, { color: theme.colors.primary }]}>Listen</Text>
        </Press>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.background },
  missing: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.colors.background,
    gap: theme.spacing.md,
  },
  missingText: { fontFamily: theme.fonts.body, color: theme.colors.textSecondary },
  hero: { width, height: width * 1.05, backgroundColor: theme.colors.surfaceSunken },
  heroScrim: { flex: 1, paddingHorizontal: theme.spacing.lg },
  backBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.9)',
    alignItems: 'center',
    justifyContent: 'center',
    ...theme.shadows.subtle,
  },
  backIcon: { fontSize: 24, color: theme.colors.text, marginTop: -2 },
  content: { paddingHorizontal: theme.spacing.lg, marginTop: -theme.spacing.sm },
  themeChip: {
    alignSelf: 'flex-start',
    paddingHorizontal: 14,
    paddingVertical: 5,
    borderRadius: theme.radius.pill,
    marginBottom: theme.spacing.sm,
  },
  themeChipText: { fontFamily: theme.fonts.bodyBold, fontSize: 13 },
  title: { fontFamily: theme.fonts.displayBold, fontSize: 30, color: theme.colors.text, marginBottom: theme.spacing.sm },
  metaRow: { flexDirection: 'row', gap: theme.spacing.sm, marginBottom: theme.spacing.md },
  metaPill: {
    backgroundColor: theme.colors.surface,
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: theme.radius.pill,
    ...theme.shadows.subtle,
  },
  metaText: { fontFamily: theme.fonts.bodyBold, fontSize: 13, color: theme.colors.textSecondary },
  description: {
    fontFamily: theme.fonts.body,
    fontSize: 16,
    lineHeight: 25,
    color: theme.colors.text,
    marginBottom: theme.spacing.lg,
  },
  moralCard: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.lg,
    padding: theme.spacing.lg,
    ...theme.shadows.soft,
    marginBottom: theme.spacing.lg,
  },
  moralLabel: {
    fontFamily: theme.fonts.bodyBold,
    fontSize: 12,
    letterSpacing: 1,
    color: theme.colors.primary,
    marginBottom: 6,
  },
  moralText: { fontFamily: theme.fonts.displayMedium, fontSize: 19, color: theme.colors.text, fontStyle: 'italic' },
  actionBar: {
    flexDirection: 'row',
    gap: theme.spacing.md,
    padding: theme.spacing.lg,
    backgroundColor: theme.colors.background,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
  },
  readBtnWrap: { flex: 1.4, borderRadius: theme.radius.pill, ...theme.shadows.soft },
  readBtn: { paddingVertical: theme.spacing.lg, borderRadius: theme.radius.pill, alignItems: 'center' },
  readBtnText: { fontFamily: theme.fonts.displayBold, fontSize: 18, color: '#fff' },
  listenBtn: {
    flex: 1,
    paddingVertical: theme.spacing.lg,
    borderRadius: theme.radius.pill,
    alignItems: 'center',
    backgroundColor: theme.colors.surface,
    borderWidth: 2,
    borderColor: theme.colors.primary,
  },
  listenBtnText: { fontFamily: theme.fonts.displayBold, fontSize: 18 },
});
