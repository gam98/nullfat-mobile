import React from "react";
import { Pressable, StyleSheet, View } from "react-native";

import { Text } from "@/components/ui";
import { useAppTheme } from "@/hooks/use-app-theme";
import { borderRadius, spacing } from "@/theme";

interface MacroItem {
  label: string;
  current: number;
  goal: number;
  color: string;
}

export interface MacroCardProps {
  protein: { current: number; goal: number };
  carbs: { current: number; goal: number };
  fats: { current: number; goal: number };
  onPress?: () => void;
}

function MacroProgressBar({ item }: { item: MacroItem }) {
  const percentage = Math.min((item.current / item.goal) * 100, 100);

  return (
    <View style={styles.macroRow}>
      <View style={styles.macroLabel}>
        <Text variant="caption" style={styles.macroName}>
          {item.label}
        </Text>
        <Text variant="caption" style={styles.macroPercentage}>
          {Math.round(percentage)}%
        </Text>
      </View>
      <View style={styles.progressContainer}>
        <View style={styles.progressBarBg}>
          <View
            style={[
              styles.progressBarFill,
              {
                width: `${percentage}%`,
                backgroundColor: item.color,
              },
            ]}
          />
        </View>
        <Text variant="caption" style={styles.macroValue}>
          {item.current}/{item.goal}g
        </Text>
      </View>
    </View>
  );
}

export function MacroCard({ protein, carbs, fats, onPress }: MacroCardProps) {
  const colors = useAppTheme();

  const macros: MacroItem[] = [
    {
      label: "Carbos",
      current: carbs.current,
      goal: carbs.goal,
      color: "#22C55E",
    },
    {
      label: "Proteína",
      current: protein.current,
      goal: protein.goal,
      color: "#F472B6",
    },
    {
      label: "Grasas",
      current: fats.current,
      goal: fats.goal,
      color: "#FBBF24",
    },
  ];

  return (
    <Pressable
      onPress={onPress}
      style={[styles.container, { backgroundColor: colors.background.card }]}
    >
      <View style={styles.header}>
        <Text variant="subheading" style={{ color: colors.text.primary }}>
          📊 Nutrición
        </Text>
        {onPress && <Text style={{ color: colors.text.secondary }}>↗</Text>}
      </View>

      <View style={styles.macrosContainer}>
        {macros.map((macro) => (
          <MacroProgressBar key={macro.label} item={macro} />
        ))}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: spacing.md,
  },
  macrosContainer: {
    gap: spacing.sm,
  },
  macroRow: {
    gap: spacing.xs,
  },
  macroLabel: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  macroName: {
    fontWeight: "600",
  },
  macroPercentage: {
    fontWeight: "600",
  },
  progressContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
  },
  progressBarBg: {
    flex: 1,
    height: 8,
    backgroundColor: "#E5E7EB",
    borderRadius: 4,
    overflow: "hidden",
  },
  progressBarFill: {
    height: "100%",
    borderRadius: 4,
  },
  macroValue: {
    width: 70,
    textAlign: "right",
    fontSize: 11,
  },
});
