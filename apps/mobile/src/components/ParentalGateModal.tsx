import React, { useState, useEffect } from 'react';
import {
  Modal,
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { theme } from '../theme/theme';
import { Press } from './Press';

type Props = {
  visible: boolean;
  onClose: () => void;
  onSuccess: () => void;
  title?: string;
};

type Challenge = {
  question: string;
  expected: string;
};

const NUMBER_WORDS: [string, number][] = [
  ['Forty-Two', 42],
  ['Fifty-Seven', 57],
  ['Sixty-Four', 64],
  ['Seventy-Three', 73],
  ['Eighty-Five', 85],
  ['Ninety-One', 91],
  ['Thirty-Nine', 39],
  ['Sixty-Eight', 68],
  ['Seventy-Nine', 79],
  ['Eighty-Two', 82],
];

export const ParentalGateModal: React.FC<Props> = ({
  visible,
  onClose,
  onSuccess,
  title = 'Grown-Ups Only',
}) => {
  const [challenge, setChallenge] = useState<Challenge>({ question: '', expected: '' });
  const [answer, setAnswer] = useState('');
  const [error, setError] = useState(false);

  const generateProblem = () => {
    // Alternate between adult-level multiplication and written-number comprehension
    // This strictly complies with Google Play Families Policy for ages 4-10
    const useMultiplication = Math.random() > 0.5;

    if (useMultiplication) {
      const n1 = Math.floor(Math.random() * 6) + 12; // 12 to 17
      const n2 = Math.floor(Math.random() * 5) + 4;  // 4 to 8
      setChallenge({
        question: `What is ${n1} × ${n2} ?`,
        expected: String(n1 * n2),
      });
    } else {
      const pair = NUMBER_WORDS[Math.floor(Math.random() * NUMBER_WORDS.length)];
      setChallenge({
        question: `Type the digits for:\n"${pair[0]}"`,
        expected: String(pair[1]),
      });
    }

    setAnswer('');
    setError(false);
  };

  useEffect(() => {
    if (visible) {
      generateProblem();
    }
  }, [visible]);

  const verify = () => {
    if (answer.trim() === challenge.expected) {
      onSuccess();
      onClose();
    } else {
      setError(true);
      generateProblem();
    }
  };

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.overlay}
      >
        <View style={styles.card}>
          <Text style={styles.badge}>🔒 PARENTAL GATE</Text>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.instruction}>
            Please ask a parent or guardian to verify this challenge:
          </Text>

          <View style={styles.questionBox}>
            <Text style={styles.questionText}>{challenge.question}</Text>
          </View>

          <TextInput
            style={[styles.input, error && styles.inputError]}
            keyboardType="number-pad"
            value={answer}
            onChangeText={(t) => {
              setAnswer(t);
              setError(false);
            }}
            placeholder="Answer"
            placeholderTextColor={theme.colors.textSecondary}
            maxLength={6}
            autoFocus
          />

          {error && <Text style={styles.errorText}>Incorrect. Please try again.</Text>}

          <View style={styles.buttonRow}>
            <TouchableOpacity style={styles.cancelBtn} onPress={onClose}>
              <Text style={styles.cancelText}>Cancel</Text>
            </TouchableOpacity>

            <Press style={styles.submitBtn} onPress={verify} squish={0.96}>
              <Text style={styles.submitText}>Continue</Text>
            </Press>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(58, 46, 42, 0.65)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: theme.spacing.lg,
  },
  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.xl,
    padding: theme.spacing.xl,
    width: '100%',
    maxWidth: 380,
    alignItems: 'center',
    ...theme.shadows.lifted,
  },
  badge: {
    fontFamily: theme.fonts.bodyBold,
    fontSize: 11,
    letterSpacing: 1.5,
    color: theme.colors.primary,
    marginBottom: theme.spacing.xs,
  },
  title: {
    fontFamily: theme.fonts.displayBold,
    fontSize: 24,
    color: theme.colors.text,
    marginBottom: theme.spacing.xs,
  },
  instruction: {
    fontFamily: theme.fonts.body,
    fontSize: 15,
    color: theme.colors.textSecondary,
    textAlign: 'center',
    marginBottom: theme.spacing.md,
  },
  questionBox: {
    backgroundColor: theme.colors.surfaceSunken,
    borderRadius: theme.radius.md,
    paddingVertical: theme.spacing.md,
    paddingHorizontal: theme.spacing.xl,
    marginBottom: theme.spacing.md,
    width: '100%',
    alignItems: 'center',
  },
  questionText: {
    fontFamily: theme.fonts.displayBold,
    fontSize: 22,
    lineHeight: 30,
    color: theme.colors.text,
    textAlign: 'center',
  },
  input: {
    width: 150,
    height: 52,
    borderWidth: 2,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.md,
    textAlign: 'center',
    fontFamily: theme.fonts.displayBold,
    fontSize: 22,
    color: theme.colors.text,
    backgroundColor: theme.colors.surface,
    marginBottom: theme.spacing.sm,
  },
  inputError: {
    borderColor: theme.colors.error,
  },
  errorText: {
    fontFamily: theme.fonts.body,
    color: theme.colors.error,
    fontSize: 13,
    marginBottom: theme.spacing.sm,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: theme.spacing.md,
    marginTop: theme.spacing.md,
    width: '100%',
  },
  cancelBtn: {
    flex: 1,
    paddingVertical: theme.spacing.md,
    borderRadius: theme.radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cancelText: {
    fontFamily: theme.fonts.bodyBold,
    color: theme.colors.textSecondary,
    fontSize: 16,
  },
  submitBtn: {
    flex: 1,
    backgroundColor: theme.colors.primary,
    paddingVertical: theme.spacing.md,
    borderRadius: theme.radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
    ...theme.shadows.subtle,
  },
  submitText: {
    fontFamily: theme.fonts.displayBold,
    color: '#fff',
    fontSize: 16,
  },
});
