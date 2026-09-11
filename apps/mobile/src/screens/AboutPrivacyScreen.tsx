import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Linking } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { theme } from '../theme/theme';
import { Press } from '../components/Press';
import { ParentalGateModal } from '../components/ParentalGateModal';
import { useApp } from '../context/AppContext';
import { AGE_BANDS, ageBandLabel } from '../data/ageBands';
import type { RootStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'AboutPrivacy'>;

export const AboutPrivacyScreen = ({ navigation }: Props) => {
  const { age, setAge } = useApp();
  const [gateVisible, setGateVisible] = useState(false);
  const [pendingUrl, setPendingUrl] = useState<string | null>(null);

  const openExternal = (url: string) => {
    setPendingUrl(url);
    setGateVisible(true);
  };

  const handleGateSuccess = () => {
    const url = pendingUrl;
    setPendingUrl(null);
    if (url) Linking.openURL(url).catch(() => {});
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Press
          style={styles.backBtn}
          onPress={() => navigation.goBack()}
          squish={0.9}
          accessibilityLabel="Go back"
        >
          <Text style={styles.backIcon}>←</Text>
        </Press>
        <Text style={styles.headerTitle} accessibilityRole="header">
          Parents & Privacy
        </Text>
        <View style={{ width: 44 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Kid-safe and private</Text>
          <Text style={styles.cardBody}>
            Storyland is built with privacy-by-design for children and families.
          </Text>

          <View style={styles.featureList}>
            <Text style={styles.featureItem}>No personal data is collected or sent off this device</Text>
            <Text style={styles.featureItem}>Reading progress is saved only on this device</Text>
            <Text style={styles.featureItem}>No advertisements or sponsored content</Text>
            <Text style={styles.featureItem}>No third-party tracking or analytics SDKs</Text>
            <Text style={styles.featureItem}>Fully functional offline with bundled stories</Text>
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Reading age preference</Text>
          <Text style={styles.cardBody}>
            Currently showing stories for ages{' '}
            <Text style={{ fontFamily: theme.fonts.displayBold, color: theme.colors.primary }}>
              {ageBandLabel(age)}
            </Text>
            .
          </Text>
          <View style={styles.ageButtons}>
            {AGE_BANDS.map((b) => (
              <Press
                key={b.value}
                style={[styles.agePill, age === b.value && styles.agePillActive]}
                onPress={() => setAge(b.value)}
                accessibilityLabel={`Set reading age to ${b.label}`}
                accessibilityState={{ selected: age === b.value }}
              >
                <Text style={[styles.agePillText, age === b.value && styles.agePillTextActive]}>
                  Ages {b.label}
                </Text>
              </Press>
            ))}
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Story library and audio</Text>
          <Text style={styles.cardBody}>
            Our library consists of 10 original retellings of classic moral fables (Aesop and
            traditional folklore). Narration uses your device's built-in speech synthesizer. No
            audio is recorded or uploaded.
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Privacy policy</Text>
          <Text style={styles.cardBody}>
            Storyland does not collect names, emails, accounts, location, photos, or microphone
            input. Age preference and finished stories stay on this device and are erased if you
            uninstall the app.
          </Text>
          <Text style={styles.cardBody}>
            Opening a website or email from this screen requires an adult to pass a parental gate
            first.
          </Text>
          <Press
            style={styles.linkBtn}
            onPress={() => openExternal('mailto:support@shahid.co.in')}
            squish={0.97}
            accessibilityLabel="Contact the developer by email. Parental gate required."
          >
            <Text style={styles.linkBtnText}>Contact developer</Text>
          </Press>
        </View>

        <Text style={styles.versionText}>Storyland v1.0.0 (Build 1)</Text>
      </ScrollView>

      <ParentalGateModal
        visible={gateVisible}
        onClose={() => {
          setGateVisible(false);
          setPendingUrl(null);
        }}
        onSuccess={handleGateSuccess}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.background },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: theme.spacing.lg,
    paddingTop: theme.spacing.sm,
    paddingBottom: theme.spacing.md,
  },
  backBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: theme.colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    ...theme.shadows.subtle,
  },
  backIcon: { fontSize: 22, color: theme.colors.text },
  headerTitle: {
    fontFamily: theme.fonts.displayBold,
    fontSize: 20,
    color: theme.colors.text,
  },
  content: { padding: theme.spacing.lg, gap: theme.spacing.md, paddingBottom: 60 },
  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.lg,
    padding: theme.spacing.lg,
    ...theme.shadows.soft,
  },
  cardTitle: {
    fontFamily: theme.fonts.displayBold,
    fontSize: 19,
    color: theme.colors.text,
    marginBottom: theme.spacing.xs,
  },
  cardBody: {
    fontFamily: theme.fonts.body,
    fontSize: 15,
    lineHeight: 22,
    color: theme.colors.textSecondary,
    marginBottom: theme.spacing.md,
  },
  featureList: { gap: 6 },
  featureItem: {
    fontFamily: theme.fonts.bodySemi,
    fontSize: 14,
    color: theme.colors.text,
  },
  ageButtons: {
    flexDirection: 'row',
    gap: theme.spacing.sm,
  },
  agePill: {
    flex: 1,
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.radius.pill,
    borderWidth: 1.5,
    borderColor: theme.colors.border,
    alignItems: 'center',
    backgroundColor: theme.colors.surfaceSunken,
  },
  agePillActive: {
    borderColor: theme.colors.primary,
    backgroundColor: theme.colors.primary,
  },
  agePillText: {
    fontFamily: theme.fonts.bodyBold,
    fontSize: 13,
    color: theme.colors.textSecondary,
  },
  agePillTextActive: {
    color: '#fff',
  },
  linkBtn: {
    backgroundColor: theme.colors.surfaceSunken,
    paddingVertical: theme.spacing.md,
    borderRadius: theme.radius.pill,
    alignItems: 'center',
  },
  linkBtnText: {
    fontFamily: theme.fonts.bodyBold,
    fontSize: 15,
    color: theme.colors.primary,
  },
  versionText: {
    fontFamily: theme.fonts.body,
    fontSize: 13,
    color: theme.colors.textSecondary,
    textAlign: 'center',
    marginTop: theme.spacing.md,
  },
});
