// Storyland design system — warm, magical, claymorphism-inspired.
// Soft clay depth, rounded shapes, playful-but-calm palette.

export const theme = {
  colors: {
    // Warm, soft foundation
    background: '#FFF9F0', // warm cream
    backgroundAlt: '#FDF1E3', // slightly deeper cream for depth
    surface: '#FFFFFF',
    surfaceSunken: '#F6EEE3',

    // Playful primaries
    primary: '#FF7A59', // warm coral
    primaryDark: '#F0603C',
    secondary: '#6C5CE7', // magical violet
    secondaryDark: '#5A4BD1',
    tertiary: '#4ECDC4', // calm teal
    sun: '#FFC94D', // golden accent

    // Text
    text: '#3A2E2A', // warm near-black (cocoa)
    textSecondary: '#8A7B72',
    textOnColor: '#FFFFFF',

    // Utility
    border: '#EFE3D4',
    success: '#63C89B',
    warning: '#FFC94D',
    error: '#FF6B6B',

    // Soft shadow tint (warm, not pure black — reads as clay)
    shadowTint: '#C9A88A',
  },

  // Warm night-sky tones for the reader / bedtime feel
  night: {
    background: '#2A2440',
    surface: '#372F52',
    text: '#F4EFE6',
    textSecondary: '#C6BEDA',
  },

  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
  },

  radius: {
    sm: 12,
    md: 20,
    lg: 28,
    xl: 36,
    pill: 999,
  },

  // Multi-layer soft "clay" shadows (warm tint, generous blur).
  shadows: {
    soft: {
      shadowColor: '#C9A88A',
      shadowOffset: { width: 0, height: 6 },
      shadowOpacity: 0.28,
      shadowRadius: 14,
      elevation: 5,
    },
    lifted: {
      shadowColor: '#B98E6C',
      shadowOffset: { width: 0, height: 12 },
      shadowOpacity: 0.32,
      shadowRadius: 22,
      elevation: 9,
    },
    subtle: {
      shadowColor: '#C9A88A',
      shadowOffset: { width: 0, height: 3 },
      shadowOpacity: 0.18,
      shadowRadius: 8,
      elevation: 3,
    },
  },

  // Font families are registered in App.tsx via expo-font.
  // Fredoka = display/headings, Nunito = body.
  fonts: {
    display: 'Fredoka_600SemiBold',
    displayBold: 'Fredoka_700Bold',
    displayMedium: 'Fredoka_500Medium',
    body: 'Nunito_400Regular',
    bodyBold: 'Nunito_700Bold',
    bodySemi: 'Nunito_600SemiBold',
  },

  typography: {
    hero: { fontSize: 34, lineHeight: 42 },
    h1: { fontSize: 28, lineHeight: 36 },
    h2: { fontSize: 22, lineHeight: 30 },
    h3: { fontSize: 18, lineHeight: 26 },
    bodyLarge: { fontSize: 18, lineHeight: 28 },
    body: { fontSize: 16, lineHeight: 24 },
    caption: { fontSize: 13, lineHeight: 18 },
    // Extra-large, airy type for the reader
    reader: { fontSize: 24, lineHeight: 38 },
  },
};

export type Theme = typeof theme;
