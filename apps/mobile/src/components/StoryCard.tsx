import React from 'react';
import { View, Text, StyleSheet, Image, ImageBackground } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { theme } from '../theme/theme';
import { Press } from './Press';
import { coverFor } from '../data/illustrations';
import type { Story } from '../data/stories';

type Props = {
  story: Story;
  onPress: () => void;
  variant?: 'feature' | 'tile' | 'row';
  read?: boolean;
};

export const StoryCard: React.FC<Props> = ({ story, onPress, variant = 'row', read }) => {
  const cover = coverFor(story.cover);
  const a11yLabel = `${story.title}. ${story.readingTimeMinutes} minute story for ages ${story.ageMin} to ${story.ageMax}${read ? '. Finished' : ''}`;

  if (variant === 'feature') {
    return (
      <Press
        style={styles.feature}
        onPress={onPress}
        squish={0.97}
        accessibilityLabel={a11yLabel}
      >
        <ImageBackground
          source={cover}
          style={styles.featureImage}
          imageStyle={{ borderRadius: theme.radius.xl }}
        >
          <LinearGradient
            colors={['transparent', 'rgba(58,46,42,0.05)', 'rgba(58,46,42,0.85)']}
            style={styles.featureScrim}
          >
            <View style={styles.themeChipLight}>
              <Text style={styles.themeChipLightText}>{story.theme}</Text>
            </View>
            <View>
              <Text style={styles.featureTitle} numberOfLines={2}>
                {story.title}
              </Text>
              <Text style={styles.featureMoral} numberOfLines={2}>
                “{story.moral}”
              </Text>
              <View style={styles.metaRow}>
                <Text style={styles.metaLight}>{story.readingTimeMinutes} min</Text>
                <View style={styles.dot} />
                <Text style={styles.metaLight}>
                  Ages {story.ageMin}–{story.ageMax}
                </Text>
              </View>
            </View>
          </LinearGradient>
        </ImageBackground>
      </Press>
    );
  }

  if (variant === 'tile') {
    return (
      <Press style={styles.tile} onPress={onPress} accessibilityLabel={a11yLabel}>
        <View style={styles.tileImageWrap}>
          {cover ? (
            <Image source={cover} style={styles.tileImage} />
          ) : (
            <LinearGradient colors={story.gradient} style={styles.tileImage} />
          )}
          {read && (
            <View style={styles.readBadge}>
              <Text style={styles.readBadgeText}>✓</Text>
            </View>
          )}
        </View>
        <Text style={styles.tileTitle} numberOfLines={1}>
          {story.title}
        </Text>
        <Text style={styles.tileMeta}>{story.readingTimeMinutes} min</Text>
      </Press>
    );
  }

  // row
  return (
    <Press style={styles.row} onPress={onPress} accessibilityLabel={a11yLabel}>
      <View style={styles.rowImageWrap}>
        {cover ? (
          <Image source={cover} style={styles.rowImage} />
        ) : (
          <LinearGradient colors={story.gradient} style={styles.rowImage} />
        )}
      </View>
      <View style={styles.rowContent}>
        <View style={[styles.themeChip, { backgroundColor: story.gradient[0] + '33' }]}>
          <Text style={[styles.themeChipText, { color: story.accent }]}>{story.theme}</Text>
        </View>
        <Text style={styles.rowTitle} numberOfLines={1}>
          {story.title}
        </Text>
        <Text style={styles.rowMoral} numberOfLines={2}>
          “{story.moral}”
        </Text>
        <View style={styles.metaRow}>
          <Text style={styles.metaDark}>{story.readingTimeMinutes} min</Text>
          <View style={[styles.dot, { backgroundColor: theme.colors.textSecondary }]} />
          <Text style={styles.metaDark}>
            Ages {story.ageMin}–{story.ageMax}
          </Text>
        </View>
      </View>
      {read && (
        <View style={[styles.readBadge, styles.readBadgeInline]}>
          <Text style={styles.readBadgeText}>✓</Text>
        </View>
      )}
    </Press>
  );
};

const styles = StyleSheet.create({
  // Feature
  feature: {
    borderRadius: theme.radius.xl,
    ...theme.shadows.lifted,
    marginBottom: theme.spacing.sm,
  },
  featureImage: {
    height: 340,
    width: '100%',
    justifyContent: 'flex-end',
    backgroundColor: theme.colors.surfaceSunken,
    borderRadius: theme.radius.xl,
  },
  featureScrim: {
    flex: 1,
    justifyContent: 'space-between',
    padding: theme.spacing.lg,
    borderRadius: theme.radius.xl,
  },
  featureTitle: {
    fontFamily: theme.fonts.displayBold,
    fontSize: 28,
    color: '#fff',
    marginBottom: 4,
  },
  featureMoral: {
    fontFamily: theme.fonts.bodySemi,
    fontSize: 15,
    color: 'rgba(255,255,255,0.9)',
    fontStyle: 'italic',
    marginBottom: theme.spacing.sm,
  },

  // Tile
  tile: {
    width: 150,
    marginRight: theme.spacing.md,
  },
  tileImageWrap: {
    borderRadius: theme.radius.lg,
    ...theme.shadows.soft,
    marginBottom: theme.spacing.sm,
  },
  tileImage: {
    height: 180,
    width: 150,
    borderRadius: theme.radius.lg,
    backgroundColor: theme.colors.surfaceSunken,
  },
  tileTitle: {
    fontFamily: theme.fonts.displayMedium,
    fontSize: 15,
    color: theme.colors.text,
  },
  tileMeta: {
    fontFamily: theme.fonts.body,
    fontSize: 12,
    color: theme.colors.textSecondary,
  },

  // Row
  row: {
    flexDirection: 'row',
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.lg,
    padding: theme.spacing.sm,
    marginBottom: theme.spacing.md,
    alignItems: 'center',
    ...theme.shadows.soft,
  },
  rowImageWrap: {
    ...theme.shadows.subtle,
  },
  rowImage: {
    width: 92,
    height: 92,
    borderRadius: theme.radius.md,
    backgroundColor: theme.colors.surfaceSunken,
  },
  rowContent: {
    flex: 1,
    paddingHorizontal: theme.spacing.md,
  },
  rowTitle: {
    fontFamily: theme.fonts.displayMedium,
    fontSize: 17,
    color: theme.colors.text,
    marginTop: 4,
  },
  rowMoral: {
    fontFamily: theme.fonts.body,
    fontSize: 13,
    color: theme.colors.textSecondary,
    fontStyle: 'italic',
    marginBottom: 6,
  },

  // Shared
  metaRow: { flexDirection: 'row', alignItems: 'center' },
  metaLight: { fontFamily: theme.fonts.bodyBold, fontSize: 12, color: 'rgba(255,255,255,0.92)' },
  metaDark: { fontFamily: theme.fonts.bodyBold, fontSize: 12, color: theme.colors.textSecondary },
  dot: {
    width: 3,
    height: 3,
    borderRadius: 2,
    backgroundColor: 'rgba(255,255,255,0.7)',
    marginHorizontal: 8,
  },
  themeChip: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: theme.radius.pill,
  },
  themeChipText: { fontFamily: theme.fonts.bodyBold, fontSize: 11 },
  themeChipLight: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(255,255,255,0.25)',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: theme.radius.pill,
  },
  themeChipLightText: { fontFamily: theme.fonts.bodyBold, fontSize: 12, color: '#fff' },
  readBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: theme.colors.success,
    alignItems: 'center',
    justifyContent: 'center',
    ...theme.shadows.subtle,
  },
  readBadgeInline: { position: 'relative', top: 0, right: 0 },
  readBadgeText: { color: '#fff', fontFamily: theme.fonts.bodyBold, fontSize: 14 },
});
