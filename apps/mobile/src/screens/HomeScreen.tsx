import React, { useMemo } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { theme } from '../theme/theme';
import { StoryCard } from '../components/StoryCard';
import { FloatingBlobs } from '../components/FloatingBlobs';
import { Press } from '../components/Press';
import { useApp } from '../context/AppContext';
import { featuredStories, getStoryById, storiesForAge, type Story } from '../data/stories';
import { ageBandLabel } from '../data/ageBands';
import type { RootStackParamList } from '../navigation/types';

const greeting = () => {
  const h = new Date().getHours();
  if (h < 12) return { text: 'Good Morning', emoji: '☀️' };
  if (h < 18) return { text: 'Good Afternoon', emoji: '🌤️' };
  return { text: 'Good Night', emoji: '🌙' };
};

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

export const HomeScreen = ({ navigation }: Props) => {
  const { age, isRead, lastReadStoryId, getPageIndex } = useApp();
  const g = greeting();

  const visible = useMemo<Story[]>(() => storiesForAge(age), [age]);

  const todaysStory = useMemo<Story | undefined>(() => {
    const feats = featuredStories().filter((s) => visible.includes(s));
    const pool = feats.length > 0 ? feats : visible;
    if (pool.length === 0) return undefined;
    const day = new Date().getDate();
    return pool[day % pool.length];
  }, [visible]);

  const continueStory =
    lastReadStoryId && !isRead(lastReadStoryId) ? getStoryById(lastReadStoryId) : undefined;

  const byTheme = useMemo(() => {
    const map = new Map<string, Story[]>();
    for (const s of visible) {
      if (!map.has(s.theme)) map.set(s.theme, []);
      map.get(s.theme)!.push(s);
    }
    return Array.from(map.entries());
  }, [visible]);

  const open = (story: Story) => navigation.navigate('StoryDetail', { storyId: story.id });

  const resume = (story: Story) => {
    const page = getPageIndex(story.id);
    if (page > 0) {
      navigation.navigate('StoryReader', { storyId: story.id, mode: 'read' });
    } else {
      open(story);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <FloatingBlobs />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        <View style={styles.headerRow}>
          <View>
            <Text style={styles.greeting} accessibilityRole="header">
              {g.text} {g.emoji}
            </Text>
            <Text style={styles.subgreeting}>Stories for ages {ageBandLabel(age)}</Text>
          </View>
          <Press
            style={styles.settingsBtn}
            onPress={() => navigation.navigate('AboutPrivacy')}
            squish={0.9}
            accessibilityLabel="Parents and privacy"
          >
            <Text style={styles.settingsIcon}>🛡️</Text>
          </Press>
        </View>

        {continueStory && (
          <>
            <Text style={styles.sectionLabel}>Continue Reading</Text>
            <View style={styles.section}>
              <StoryCard
                story={continueStory}
                onPress={() => resume(continueStory)}
                read={isRead(continueStory.id)}
              />
            </View>
          </>
        )}

        {todaysStory && (
          <>
            <Text style={styles.sectionLabel}>Today's Story</Text>
            <View style={styles.section}>
              <StoryCard story={todaysStory} variant="feature" onPress={() => open(todaysStory)} />
            </View>
          </>
        )}

        <Text style={styles.sectionLabel}>Popular Stories</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.hList}
        >
          {visible.map((item) => (
            <StoryCard
              key={item.id}
              story={item}
              variant="tile"
              onPress={() => open(item)}
              read={isRead(item.id)}
            />
          ))}
        </ScrollView>

        {byTheme.map(([themeName, list]) => (
          <View key={themeName}>
            <Text style={styles.sectionLabel}>Stories about {themeName}</Text>
            <View style={styles.section}>
              {list.map((s) => (
                <StoryCard key={s.id} story={s} onPress={() => open(s)} read={isRead(s.id)} />
              ))}
            </View>
          </View>
        ))}

        <View style={{ height: theme.spacing.xxl }} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.background },
  scroll: { paddingHorizontal: theme.spacing.lg, paddingTop: theme.spacing.md },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.lg,
    marginTop: theme.spacing.sm,
  },
  settingsBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: theme.colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    ...theme.shadows.subtle,
  },
  settingsIcon: { fontSize: 20 },
  greeting: { fontFamily: theme.fonts.displayBold, fontSize: 28, color: theme.colors.text },
  subgreeting: { fontFamily: theme.fonts.body, fontSize: 15, color: theme.colors.textSecondary, marginTop: 2 },
  sectionLabel: {
    fontFamily: theme.fonts.displayBold,
    fontSize: 19,
    color: theme.colors.text,
    marginTop: theme.spacing.xl,
    marginBottom: theme.spacing.md,
  },
  section: {},
  hList: { paddingBottom: theme.spacing.sm, paddingRight: theme.spacing.lg },
});
