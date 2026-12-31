import { useEffect, useState, type ReactNode } from 'react';
import { Animated, Platform, StyleSheet, View, type DimensionValue } from 'react-native';
import { theme } from '../theme';

interface BlockProps {
  width?: DimensionValue;
  height?: number;
  round?: boolean;
}

// One grey placeholder bar or circle.
export function SkeletonBlock({ width = '100%', height = theme.sizes.skeletonText, round }: BlockProps) {
  return (
    <View
      style={[
        styles.block,
        { width, height },
        round && { width: height, borderRadius: theme.radius.pill },
      ]}
    />
  );
}

// Wraps placeholder blocks and gently pulses them, so the screen reads as "loading".
export function Skeleton({ children }: { children: ReactNode }) {
  const [pulse] = useState(() => new Animated.Value(1));

  useEffect(() => {
    const step = (toValue: number) =>
      Animated.timing(pulse, {
        toValue,
        duration: theme.motion.skeletonPulseMs,
        useNativeDriver: Platform.OS !== 'web',
      });
    const loop = Animated.loop(Animated.sequence([step(theme.opacity.skeletonLow), step(1)]));
    loop.start();
    return () => loop.stop();
  }, [pulse]);

  return (
    <Animated.View
      style={[styles.wrap, { opacity: pulse }]}
      accessibilityRole="progressbar"
      accessibilityLabel="Loading"
    >
      {children}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: theme.spacing.lg },
  block: { backgroundColor: theme.colors.surfaceMuted, borderRadius: theme.radius.sm },
});
