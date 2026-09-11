import React, { useEffect, useRef, useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  Image,
  Dimensions,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import * as Speech from 'expo-speech';
import { Audio } from 'expo-av';
import { activateKeepAwakeAsync, deactivateKeepAwake } from 'expo-keep-awake';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { theme } from '../theme/theme';
import { Press } from '../components/Press';
import { getStoryById } from '../data/stories';
import { coverFor } from '../data/illustrations';
import { useApp } from '../context/AppContext';
import { getNarrationAudio } from '../data/narration';
import type { RootStackParamList } from '../navigation/types';

const { width } = Dimensions.get('window');

type Props = NativeStackScreenProps<RootStackParamList, 'StoryReader'>;

export const StoryReaderScreen = ({ route, navigation }: Props) => {
  const storyId = route.params?.storyId;
  const mode = route.params?.mode ?? 'read';
  const story = storyId ? getStoryById(storyId) : undefined;
  const { setLastRead, getPageIndex, setPageIndex } = useApp();

  const sections = story?.sections ?? [];
  const savedPage = storyId ? getPageIndex(storyId) : 0;
  const initialIndex = Math.min(Math.max(savedPage, 0), Math.max(sections.length - 1, 0));

  const [index, setIndex] = useState(initialIndex);
  const [isPlaying, setIsPlaying] = useState(mode === 'listen');
  const [isNightMode, setIsNightMode] = useState(false);

  const fade = useRef(new Animated.Value(1)).current;
  const speechRequestId = useRef(0);
  const speakTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const soundRef = useRef<Audio.Sound | null>(null);
  const currentSoundIndex = useRef<number | null>(null);

  const current = sections[index];
  const isLast = sections.length > 0 && index === sections.length - 1;

  useEffect(() => {
    Audio.setAudioModeAsync({
      playsInSilentModeIOS: true,
      staysActiveInBackground: false,
    }).catch(() => {});
  }, []);

  const clearSpeakTimeout = () => {
    if (speakTimeout.current) {
      clearTimeout(speakTimeout.current);
      speakTimeout.current = null;
    }
  };

  const unloadSound = async () => {
    if (soundRef.current) {
      try {
        await soundRef.current.unloadAsync();
      } catch (e) {}
      soundRef.current = null;
    }
  };

  useEffect(() => {
    if (storyId) setLastRead(storyId);
    return () => {
      speechRequestId.current += 1;
      clearSpeakTimeout();
      Speech.stop();
      unloadSound();
    };
  }, [storyId]);

  useEffect(() => {
    if (storyId && sections.length > 0) {
      setPageIndex(storyId, index);
    }
  }, [index, storyId, sections.length]);

  useEffect(() => {
    fade.setValue(0);
    Animated.timing(fade, {
      toValue: 1,
      duration: 280,
      useNativeDriver: true,
    }).start();
  }, [index]);

  const playContent = useCallback(
    async (textToSpeak: string, currentIndex: number, night: boolean) => {
      const currentId = ++speechRequestId.current;
      clearSpeakTimeout();
      Speech.stop();

      if (currentSoundIndex.current !== currentIndex) {
        await unloadSound();
      }

      if (!story) return;

      const narrationAsset = getNarrationAudio(story.id, sections[currentIndex].sequence);

      if (narrationAsset && (!soundRef.current || currentSoundIndex.current !== currentIndex)) {
        try {
          const { sound } = await Audio.Sound.createAsync(
            narrationAsset,
            {
              shouldPlay: true,
              rate: night ? 0.93 : 1.0,
              shouldCorrectPitch: true,
            },
            (status) => {
              if (status.isLoaded && status.didJustFinish) {
                if (currentId !== speechRequestId.current) return;
                if (currentIndex < sections.length - 1) {
                  setIndex((i) => i + 1);
                } else {
                  setIsPlaying(false);
                  if (storyId) navigation.replace('Complete', { storyId });
                }
              }
            }
          );
          soundRef.current = sound;
          currentSoundIndex.current = currentIndex;
          return;
        } catch (err) {
          console.warn('Failed to play audio asset, falling back to speech', err);
        }
      }

      // Fallback to Speech if no narrationAsset or if loading it failed
      if (!narrationAsset || !soundRef.current || currentSoundIndex.current !== currentIndex) {
        speakTimeout.current = setTimeout(() => {
          if (currentId !== speechRequestId.current) return;

          Speech.speak(textToSpeak, {
            rate: night ? 0.86 : 0.92,
            pitch: night ? 0.98 : 1.06,
            onDone: () => {
              if (currentId !== speechRequestId.current) return;
              if (currentIndex < sections.length - 1) {
                setIndex((i) => i + 1);
              } else {
                setIsPlaying(false);
                if (storyId) navigation.replace('Complete', { storyId });
              }
            },
            onError: () => {
              if (currentId === speechRequestId.current) {
                setIsPlaying(false);
              }
            },
          });
        }, 100);
      }
    },
    [sections, story, storyId, navigation]
  );

  useEffect(() => {
    if (isPlaying && current) {
      if (soundRef.current && currentSoundIndex.current === index) {
        soundRef.current.setRateAsync(isNightMode ? 0.93 : 1.0, true).catch(() => {});
        soundRef.current.playAsync().catch(() => {});
      } else {
        playContent(current.text, index, isNightMode);
      }
    } else {
      speechRequestId.current += 1;
      clearSpeakTimeout();
      Speech.stop();
      if (soundRef.current) {
        soundRef.current.pauseAsync().catch(() => {});
      }
    }
  }, [isPlaying, index, isNightMode, playContent, current]);

  useEffect(() => {
    if (isPlaying) {
      activateKeepAwakeAsync('reader').catch(() => {});
    } else {
      deactivateKeepAwake('reader').catch(() => {});
    }
    return () => {
      deactivateKeepAwake('reader').catch(() => {});
    };
  }, [isPlaying]);

  if (!story || !current) {
    return (
      <View style={[styles.missing, isNightMode && styles.missingNight]}>
        <Text style={[styles.missingText, isNightMode && styles.missingTextNight]}>
          Story content not found.
        </Text>
      </View>
    );
  }

  const goNext = async () => {
    speechRequestId.current += 1;
    clearSpeakTimeout();
    Speech.stop();
    await unloadSound();
    currentSoundIndex.current = null;
    if (isLast) {
      navigation.replace('Complete', { storyId: story.id });
    } else {
      setIndex(index + 1);
    }
  };

  const goPrev = async () => {
    if (index === 0) return;
    speechRequestId.current += 1;
    clearSpeakTimeout();
    Speech.stop();
    await unloadSound();
    currentSoundIndex.current = null;
    setIndex(index - 1);
  };

  const progress = (index + 1) / sections.length;
  const currentBg = isNightMode ? theme.night.background : theme.colors.background;
  const currentTextColor = isNightMode ? theme.night.text : theme.colors.text;

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: currentBg }]}>
      <View style={styles.topBar}>
        <Press
          style={[styles.iconBtn, isNightMode && styles.iconBtnNight]}
          onPress={() => {
            speechRequestId.current += 1;
            clearSpeakTimeout();
            Speech.stop();
            unloadSound();
            navigation.goBack();
          }}
          squish={0.9}
          hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
          accessibilityLabel="Close story"
        >
          <Text style={[styles.iconText, isNightMode && styles.iconTextNight]}>✕</Text>
        </Press>

        <View
          style={[styles.progressTrack, isNightMode && styles.progressTrackNight]}
          accessibilityRole="progressbar"
          accessibilityValue={{ min: 1, max: sections.length, now: index + 1 }}
          accessibilityLabel={`Page ${index + 1} of ${sections.length}`}
        >
          <View
            style={[
              styles.progressFill,
              { width: `${progress * 100}%`, backgroundColor: story.accent },
            ]}
          />
        </View>

        <Press
          style={[styles.iconBtn, isNightMode && styles.iconBtnNight]}
          onPress={() => setIsNightMode((n) => !n)}
          squish={0.9}
          hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
          accessibilityLabel={isNightMode ? 'Switch to day mode' : 'Switch to bedtime mode'}
        >
          <Text style={styles.iconText}>{isNightMode ? '☀️' : '🌙'}</Text>
        </Press>

        <Press
          style={[styles.iconBtn, isNightMode && styles.iconBtnNight]}
          onPress={() => setIsPlaying((p) => !p)}
          squish={0.9}
          hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
          accessibilityLabel={isPlaying ? 'Pause narration' : 'Play narration'}
        >
          <Text style={styles.iconText}>{isPlaying ? '⏸' : '🔊'}</Text>
        </Press>
      </View>

      <View style={styles.illoWrap}>
        <Image
          source={coverFor(story.cover)}
          style={styles.illo}
          accessibilityLabel={`${story.title} illustration`}
        />
        <LinearGradient colors={['transparent', currentBg]} style={styles.illoFade} />
        <View style={[styles.chapterPill, isNightMode && styles.vignettePillNight]}>
          <Text style={[styles.vignetteText, isNightMode && styles.vignetteTextNight]}>
            Chapter {index + 1} of {sections.length}
          </Text>
        </View>
      </View>

      <Animated.View style={[styles.textWrap, { opacity: fade }]}>
        <ScrollView contentContainerStyle={styles.textScroll} showsVerticalScrollIndicator={false}>
          <Text style={[styles.pageText, { color: currentTextColor }]}>{current.text}</Text>
        </ScrollView>
      </Animated.View>

      <View style={styles.footer}>
        <View style={styles.dots}>
          {sections.map((_, i) => (
            <View
              key={i}
              style={[
                styles.dot,
                isNightMode && styles.dotNight,
                i === index && { backgroundColor: story.accent, width: 24 },
              ]}
            />
          ))}
        </View>

        <View style={styles.controls}>
          <Press
            style={[
              styles.navBtn,
              isNightMode && styles.navBtnNight,
              index === 0 && styles.navBtnDisabled,
            ]}
            onPress={goPrev}
            disabled={index === 0}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
            accessibilityLabel="Previous page"
          >
            <Text style={[styles.navBtnText, isNightMode && styles.navBtnTextNight]}>Previous</Text>
          </Press>

          <Press
            style={styles.nextWrap}
            onPress={goNext}
            squish={0.95}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
            accessibilityLabel={isLast ? 'Finish story' : 'Next page'}
          >
            <LinearGradient
              colors={[story.gradient[0], story.gradient[1]]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.nextBtn}
            >
              <Text style={styles.nextText}>{isLast ? 'Finish' : 'Next'}</Text>
            </LinearGradient>
          </Press>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  missing: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.colors.background,
  },
  missingNight: { backgroundColor: theme.night.background },
  missingText: { fontFamily: theme.fonts.body, color: theme.colors.textSecondary },
  missingTextNight: { color: theme.night.textSecondary },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.md,
    paddingTop: theme.spacing.sm,
    gap: theme.spacing.sm,
  },
  iconBtn: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: theme.colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    ...theme.shadows.subtle,
  },
  iconBtnNight: {
    backgroundColor: theme.night.surface,
  },
  iconText: { fontSize: 20, color: theme.colors.text },
  iconTextNight: { color: theme.night.text },
  progressTrack: {
    flex: 1,
    height: 10,
    borderRadius: 5,
    backgroundColor: theme.colors.surfaceSunken,
    overflow: 'hidden',
  },
  progressTrackNight: {
    backgroundColor: theme.night.surface,
  },
  progressFill: { height: 10, borderRadius: 5 },
  illoWrap: {
    marginTop: theme.spacing.sm,
    marginHorizontal: theme.spacing.lg,
    borderRadius: theme.radius.lg,
    overflow: 'hidden',
    ...theme.shadows.soft,
  },
  illo: { width: width - theme.spacing.lg * 2, height: (width - theme.spacing.lg * 2) * 0.58 },
  illoFade: { position: 'absolute', bottom: 0, left: 0, right: 0, height: 40 },
  chapterPill: {
    position: 'absolute',
    bottom: theme.spacing.sm,
    left: theme.spacing.sm,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: theme.radius.pill,
    backgroundColor: 'rgba(255,255,255,0.9)',
  },
  vignettePillNight: {
    backgroundColor: theme.night.surface,
  },
  vignetteText: {
    fontFamily: theme.fonts.bodyBold,
    fontSize: 13,
    color: theme.colors.textSecondary,
    letterSpacing: 0.5,
  },
  vignetteTextNight: {
    color: theme.night.textSecondary,
  },
  textWrap: {
    flex: 1,
    paddingHorizontal: theme.spacing.xl,
  },
  textScroll: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingVertical: theme.spacing.md,
  },
  pageText: {
    fontFamily: theme.fonts.body,
    fontSize: 23,
    lineHeight: 37,
    textAlign: 'center',
  },
  footer: { padding: theme.spacing.lg, paddingBottom: theme.spacing.xl },
  dots: { flexDirection: 'row', justifyContent: 'center', gap: 6, marginBottom: theme.spacing.lg },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: theme.colors.border },
  dotNight: { backgroundColor: '#453C61' },
  controls: { flexDirection: 'row', gap: theme.spacing.md, alignItems: 'center' },
  navBtn: {
    flex: 1,
    paddingVertical: theme.spacing.md + 4,
    borderRadius: theme.radius.pill,
    alignItems: 'center',
    backgroundColor: theme.colors.surface,
    ...theme.shadows.subtle,
  },
  navBtnNight: {
    backgroundColor: theme.night.surface,
  },
  navBtnDisabled: { opacity: 0.4 },
  navBtnText: {
    fontFamily: theme.fonts.displayMedium,
    fontSize: 17,
    color: theme.colors.textSecondary,
  },
  navBtnTextNight: {
    color: theme.night.textSecondary,
  },
  nextWrap: { flex: 1.3, borderRadius: theme.radius.pill, ...theme.shadows.soft },
  nextBtn: {
    paddingVertical: theme.spacing.md + 4,
    borderRadius: theme.radius.pill,
    alignItems: 'center',
  },
  nextText: { fontFamily: theme.fonts.displayBold, fontSize: 18, color: '#fff' },
});
