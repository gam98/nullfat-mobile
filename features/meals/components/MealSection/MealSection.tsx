import * as Haptics from "expo-haptics";
import React from "react";
import { Pressable, Text as RNText, StyleSheet, View } from "react-native";

import { IconSymbol } from "@/components/ui/icon-symbol";
import { Text } from "@/components/ui/Text/Text";
import {
  MEAL_TYPE_ICONS,
  MEAL_TYPE_LABELS,
  MealType,
} from "@/features/meals/types";
import { useAppTheme } from "@/hooks/use-app-theme";
import { borderRadius, spacing } from "@/theme";

export interface MealSectionProps {
  type: MealType;
  totalCalories?: number;
  totalProtein?: number;
  isEmpty: boolean;
  onAddPress: () => void;
}

export function MealSection({
  type,
  totalCalories = 0,
  totalProtein = 0,
  isEmpty,
  onAddPress,
}: MealSectionProps) {
  const colors = useAppTheme();

  const handleAddPress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onAddPress();
  };

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: colors.background.card,
          borderColor: colors.border,
        },
      ]}
    >
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.titleRow}>
          <RNText style={styles.icon}>{MEAL_TYPE_ICONS[type]}</RNText>
          <Text variant="subheading" style={{ color: colors.text.primary }}>
            {MEAL_TYPE_LABELS[type]}
          </Text>
        </View>

        <Pressable
          onPress={handleAddPress}
          style={({ pressed }) => [
            styles.addButton,
            {
              backgroundColor: colors.input.background,
              opacity: pressed ? 0.6 : 1,
            },
          ]}
        >
          <IconSymbol name="plus" size={20} color={colors.brand.primary} />
        </Pressable>
      </View>

      {/* Content */}
      {isEmpty ? (
        <View style={styles.emptyState}>
          <Text variant="body" style={{ color: colors.text.secondary }}>
            No hay alimentos agregados
          </Text>
        </View>
      ) : (
        <View style={styles.totalsRow}>
          <Text variant="caption" style={{ color: colors.text.secondary }}>
            {Math.round(totalCalories)} kcal
          </Text>
          <Text variant="caption" style={{ color: colors.text.secondary }}>
            •
          </Text>
          <Text variant="caption" style={{ color: colors.text.secondary }}>
            {Math.round(totalProtein)}g proteína
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderWidth: 1,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  titleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
  },
  icon: {
    fontSize: 24,
  },
  addButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
  },
  addButtonText: {
    fontSize: 20,
    fontWeight: "300",
  },
  emptyState: {
    paddingVertical: spacing.sm,
    alignItems: "center",
  },
  totalsRow: {
    flexDirection: "row",
    gap: spacing.xs,
    marginTop: spacing.sm,
  },
});
