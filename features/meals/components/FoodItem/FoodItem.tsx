import * as Haptics from "expo-haptics";
import React from "react";
import { Pressable, StyleSheet, View } from "react-native";

import { Text } from "@/components/ui";
import { useAppTheme } from "@/hooks/use-app-theme";
import { spacing } from "@/theme";

import { useRouter } from "expo-router";
import type { Food } from "../../types";

export interface FoodItemProps {
  food: Food;
}

export function FoodItem({ food }: FoodItemProps) {
  const colors = useAppTheme();
  const router = useRouter();

  const handlePress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    router.push(`/food-detail?foodId=${food.id}`);
  };

  return (
    <Pressable
      onPress={handlePress}
      style={({ pressed }) => [
        styles.container,
        {
          backgroundColor: colors.background.card,
          borderColor: colors.border,
          opacity: pressed ? 0.7 : 1,
        },
      ]}
    >
      <View style={styles.header}>
        <View style={styles.nameContainer}>
          <Text
            variant="body"
            style={{ color: colors.text.primary, fontWeight: "600" }}
            numberOfLines={1}
          >
            {food.name}
          </Text>
          {food.brand && (
            <Text
              variant="caption"
              style={{ color: colors.text.secondary, marginTop: 2 }}
              numberOfLines={1}
            >
              {food.brand}
            </Text>
          )}
        </View>
        <Text variant="body" style={{ color: colors.brand.primary, fontWeight: "700" }}>
          {food.calories} cal
        </Text>
      </View>

      <View style={styles.macrosContainer}>
        <View style={styles.macroItem}>
          <Text variant="caption" style={{ color: colors.text.secondary }}>
            Proteína
          </Text>
          <Text
            variant="caption"
            style={{ color: colors.text.primary, fontWeight: "600" }}
          >
            {food.protein}g
          </Text>
        </View>

        <View style={styles.divider} />

        <View style={styles.macroItem}>
          <Text variant="caption" style={{ color: colors.text.secondary }}>
            Carbos
          </Text>
          <Text
            variant="caption"
            style={{ color: colors.text.primary, fontWeight: "600" }}
          >
            {food.carbs}g
          </Text>
        </View>

        <View style={styles.divider} />

        <View style={styles.macroItem}>
          <Text variant="caption" style={{ color: colors.text.secondary }}>
            Grasas
          </Text>
          <Text
            variant="caption"
            style={{ color: colors.text.primary, fontWeight: "600" }}
          >
            {food.fat}g
          </Text>
        </View>
      </View>

      <Text
        variant="caption"
        style={{ color: colors.text.secondary, marginTop: spacing.xs }}
      >
        Por {food.servingSize} {food.servingUnit}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 12,
    borderWidth: 1,
    padding: spacing.md,
    marginBottom: spacing.sm,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: spacing.sm,
  },
  nameContainer: {
    flex: 1,
    marginRight: spacing.sm,
  },
  macrosContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    paddingVertical: spacing.sm,
  },
  macroItem: {
    alignItems: "center",
    flex: 1,
  },
  divider: {
    width: 1,
    height: 24,
    backgroundColor: "#E5E7EB",
  },
});
