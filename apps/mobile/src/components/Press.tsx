import React, { useRef } from 'react';
import { Animated, Pressable, PressableProps, ViewStyle } from 'react-native';

// A tactile "clay squish" wrapper — scales down slightly on press.
// Uses the built-in Animated API (no native animation deps required).

type PressProps = PressableProps & {
  children: React.ReactNode;
  style?: ViewStyle | ViewStyle[];
  squish?: number; // target scale on press
};

export const Press: React.FC<PressProps> = ({
  children,
  style,
  squish = 0.94,
  onPressIn,
  onPressOut,
  accessibilityRole = 'button',
  ...rest
}) => {
  const scale = useRef(new Animated.Value(1)).current;

  const animateTo = (to: number) =>
    Animated.spring(scale, {
      toValue: to,
      useNativeDriver: true,
      speed: 40,
      bounciness: 8,
    }).start();

  return (
    <Pressable
      accessibilityRole={accessibilityRole}
      onPressIn={(e) => {
        animateTo(squish);
        onPressIn?.(e);
      }}
      onPressOut={(e) => {
        animateTo(1);
        onPressOut?.(e);
      }}
      {...rest}
    >
      <Animated.View style={[style, { transform: [{ scale }] }]}>
        {children}
      </Animated.View>
    </Pressable>
  );
};
