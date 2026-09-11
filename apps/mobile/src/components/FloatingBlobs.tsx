import React, { useEffect, useRef, useState } from 'react';
import { AccessibilityInfo, Animated, StyleSheet, View, Easing } from 'react-native';

type Blob = {
  size: number;
  color: string;
  top: number;
  left: number;
  drift: number;
  duration: number;
};

const DEFAULT_BLOBS: Blob[] = [
  { size: 180, color: '#FFC94D', top: -40, left: -30, drift: 22, duration: 4200 },
  { size: 130, color: '#6C5CE7', top: 120, left: 260, drift: -18, duration: 5200 },
  { size: 90, color: '#4ECDC4', top: 420, left: -20, drift: 16, duration: 4800 },
  { size: 70, color: '#FF7A59', top: 560, left: 300, drift: -14, duration: 5600 },
];

const BlobView: React.FC<{ blob: Blob; animated: boolean }> = ({ blob, animated }) => {
  const y = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (!animated) return;
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(y, {
          toValue: 1,
          duration: blob.duration,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
        Animated.timing(y, {
          toValue: 0,
          duration: blob.duration,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, [y, blob.duration, animated]);

  const translateY = animated
    ? y.interpolate({
        inputRange: [0, 1],
        outputRange: [0, blob.drift],
      })
    : 0;

  return (
    <Animated.View
      pointerEvents="none"
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={{
        position: 'absolute',
        top: blob.top,
        left: blob.left,
        width: blob.size,
        height: blob.size,
        borderRadius: blob.size / 2,
        backgroundColor: blob.color,
        opacity: 0.18,
        transform: [{ translateY }],
      }}
    />
  );
};

export const FloatingBlobs: React.FC<{ blobs?: Blob[] }> = ({ blobs }) => {
  const [reduceMotion, setReduceMotion] = useState(false);
  const set = blobs ?? DEFAULT_BLOBS;

  useEffect(() => {
    let mounted = true;
    AccessibilityInfo.isReduceMotionEnabled().then((value) => {
      if (mounted) setReduceMotion(value);
    });
    const sub = AccessibilityInfo.addEventListener('reduceMotionChanged', setReduceMotion);
    return () => {
      mounted = false;
      sub.remove();
    };
  }, []);

  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      {set.map((b, i) => (
        <BlobView key={i} blob={b} animated={!reduceMotion} />
      ))}
    </View>
  );
};
