import React from 'react';
import { View, Text, StyleSheet, Image, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { theme } from '../theme/theme';
import { Press } from '../components/Press';
import { FloatingBlobs } from '../components/FloatingBlobs';
import { useApp } from '../context/AppContext';
import { coverFor } from '../data/illustrations';
import { AGE_BANDS } from '../data/ageBands';
import type { RootStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'Onboarding'>;

export const OnboardingScreen = ({ navigation }: Props) => {
  const { setAge } = useApp();

  const choose = (age: number) => {
    setAge(age);
    navigation.replace('Home');
  };

  return (
    <SafeAreaView style={styles.container}>
      <FloatingBlobs />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.hero}>
          <Image
            source={coverFor('lion-and-mouse')}
            style={styles.heroImage}
            accessibilityLabel="Storyland cover illustration of a lion and a mouse"
          />
        </View>

        <Text style={styles.brand} accessibilityRole="header">
          Storyland
        </Text>
        <Text style={styles.tagline}>Beautiful stories. Wonderful lessons.</Text>

        <Text style={styles.prompt}>Who's listening today?</Text>

        <View style={styles.ageRow}>
          {AGE_BANDS.map((band) => (
            <Press
              key={band.value}
              style={styles.ageCard}
              onPress={() => choose(band.value)}
              accessibilityLabel={`Ages ${band.label}`}
            >
              <Text style={styles.ageEmoji}>{band.emoji}</Text>
              <Text style={styles.ageLabel}>Ages</Text>
              <Text style={styles.ageValue}>{band.label}</Text>
            </Press>
          ))}
        </View>

        <Press
          style={styles.skip}
          onPress={() => choose(7)}
          squish={0.98}
          accessibilityLabel="Start exploring stories for ages 6 to 7"
        >
          <LinearGradient
            colors={[theme.colors.primary, theme.colors.primaryDark]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.skipGradient}
          >
            <Text style={styles.skipText}>Start Exploring</Text>
          </LinearGradient>
        </Press>

        <Text style={styles.footnote}>No account needed. Just stories.</Text>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.background },
  content: { padding: theme.spacing.xl, alignItems: 'center', paddingBottom: theme.spacing.xxl },
  hero: {
    marginTop: theme.spacing.md,
    borderRadius: theme.radius.xl,
    ...theme.shadows.lifted,
  },
  heroImage: {
    width: 200,
    height: 200,
    borderRadius: theme.radius.xl,
  },
  brand: {
    fontFamily: theme.fonts.displayBold,
    fontSize: 40,
    color: theme.colors.primary,
    marginTop: theme.spacing.xl,
  },
  tagline: {
    fontFamily: theme.fonts.bodySemi,
    fontSize: 16,
    color: theme.colors.textSecondary,
    marginTop: 4,
    marginBottom: theme.spacing.xxl,
  },
  prompt: {
    fontFamily: theme.fonts.display,
    fontSize: 20,
    color: theme.colors.text,
    marginBottom: theme.spacing.lg,
  },
  ageRow: {
    flexDirection: 'row',
    gap: theme.spacing.md,
    marginBottom: theme.spacing.xxl,
  },
  ageCard: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.lg,
    paddingVertical: theme.spacing.lg,
    paddingHorizontal: theme.spacing.md,
    alignItems: 'center',
    width: 100,
    ...theme.shadows.soft,
  },
  ageEmoji: { fontSize: 40, marginBottom: theme.spacing.sm },
  ageLabel: { fontFamily: theme.fonts.body, fontSize: 12, color: theme.colors.textSecondary },
  ageValue: { fontFamily: theme.fonts.displayBold, fontSize: 22, color: theme.colors.text },
  skip: { width: '100%', borderRadius: theme.radius.pill, ...theme.shadows.soft },
  skipGradient: {
    paddingVertical: theme.spacing.lg,
    borderRadius: theme.radius.pill,
    alignItems: 'center',
  },
  skipText: { fontFamily: theme.fonts.displayBold, fontSize: 18, color: '#fff' },
  footnote: {
    fontFamily: theme.fonts.body,
    fontSize: 13,
    color: theme.colors.textSecondary,
    marginTop: theme.spacing.lg,
  },
});
