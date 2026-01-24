import React from "react";
import { Pressable, View } from "react-native";

import { Text } from "@/components/ui";
import { useAppTheme } from "@/hooks/use-app-theme";

import { styles } from "./styles";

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
  showHeader?: boolean;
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

export function MacroCard({ protein, carbs, fats, onPress, showHeader = true }: MacroCardProps) {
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
      style={[
        styles.container, 
        { 
          backgroundColor: colors.background.card,
          borderWidth: 1,
          borderColor: colors.border,
        }
      ]}
    >
      {showHeader && (
        <View style={styles.header}>
          <Text variant="subheading" style={{ color: colors.text.primary }}>
            📊 Nutrición
          </Text>
          {onPress && <Text style={{ color: colors.text.secondary }}>↗</Text>}
        </View>
      )}

      <View style={styles.macrosContainer}>
        {macros.map((macro) => (
          <MacroProgressBar key={macro.label} item={macro} />
        ))}
      </View>
    </Pressable>
  );
}
