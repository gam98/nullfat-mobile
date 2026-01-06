import React, { useEffect } from "react";
import { StyleSheet, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";

import { Text } from "@/components/ui";
import { useAppTheme } from "@/hooks/use-app-theme";
import { spacing } from "@/theme";

export interface NutritionProgressProps {
  label: string;
  current: number;
  goal: number;
  unit: string;
  color?: string;
}

export function NutritionProgress({
  label,
  current,
  goal,
  unit,
  color,
}: NutritionProgressProps) {
  const colors = useAppTheme();
  const progress = useSharedValue(0);

  const progressColor = color || colors.brand.primary;
  const percentage = Math.min((current / goal) * 100, 100);

  useEffect(() => {
    progress.value = withSpring(percentage, {
      damping: 15,
      stiffness: 100,
    });
  }, [percentage]);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      width: `${progress.value}%`,
    };
  });

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text variant="body" style={{ color: colors.text.primary }}>
          {label}
        </Text>
        <Text variant="body" style={{ color: colors.text.secondary }}>
          {Math.round(current)} / {goal} {unit}
        </Text>
      </View>

      <View
        style={[
          styles.progressBar,
          {
            backgroundColor: colors.input.background,
          },
        ]}
      >
        <Animated.View
          style={[
            styles.progressFill,
            {
              backgroundColor: progressColor,
            },
            animatedStyle,
          ]}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: spacing.md,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: spacing.xs,
  },
  progressBar: {
    height: 8,
    borderRadius: 4,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    borderRadius: 4,
  },
});
