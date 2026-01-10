import * as Haptics from "expo-haptics";
import React from "react";
import {
  Image,
  Pressable,
  Text as RNText,
  StyleSheet,
  View,
} from "react-native";

import { Text } from "@/components/ui/Text/Text";
import {
  MEAL_TYPE_ICONS,
  MEAL_TYPE_LABELS,
  MealType,
} from "@/features/meals/types";
import { useAppTheme } from "@/hooks/use-app-theme";
import { borderRadius, spacing } from "@/theme";

interface FoodThumbnail {
  id: string;
  imageUrl?: string;
  name: string;
}

export interface MealCardProps {
  type: MealType;
  totalCalories: number;
  calorieRange?: { min: number; max: number };
  foodThumbnails: FoodThumbnail[];
  onAddPress: () => void;
  onPress?: () => void;
}

export function MealCard({
  type,
  totalCalories,
  calorieRange,
  foodThumbnails,
  onAddPress,
  onPress,
}: MealCardProps) {
  const colors = useAppTheme();

  const handleAddPress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onAddPress();
  };

  const displayCalories = calorieRange
    ? `${calorieRange.min} - ${calorieRange.max} kcal`
    : `${totalCalories} kcal`;

  return (
    <Pressable
      onPress={onPress}
      style={[styles.container, { backgroundColor: colors.background.card }]}
    >
      <View style={styles.content}>
        {/* Left side: Icon and info */}
        <View style={styles.leftSection}>
          <RNText style={styles.icon}>{MEAL_TYPE_ICONS[type]}</RNText>
          <View style={styles.info}>
            <Text variant="subheading" style={{ color: colors.text.primary }}>
              {MEAL_TYPE_LABELS[type]}
            </Text>
            <Text variant="caption" style={{ color: colors.text.secondary }}>
              {displayCalories}
            </Text>
          </View>
        </View>

        {/* Right side: Thumbnails and add button */}
        <View style={styles.rightSection}>
          {/* Food thumbnails */}
          <View style={styles.thumbnails}>
            {foodThumbnails.slice(0, 3).map((food, index) => (
              <View
                key={food.id}
                style={[
                  styles.thumbnail,
                  { marginLeft: index > 0 ? -8 : 0 },
                  { backgroundColor: colors.input.background },
                ]}
              >
                {food.imageUrl ? (
                  <Image
                    source={{ uri: food.imageUrl }}
                    style={styles.thumbnailImage}
                  />
                ) : (
                  <RNText style={styles.thumbnailPlaceholder}>
                    {food.name.charAt(0)}
                  </RNText>
                )}
              </View>
            ))}
          </View>

          {/* Add button */}
          <Pressable
            onPress={handleAddPress}
            style={[
              styles.addButton,
              { backgroundColor: colors.input.background },
            ]}
          >
            <RNText
              style={[styles.addButtonText, { color: colors.brand.primary }]}
            >
              +
            </RNText>
          </Pressable>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    marginBottom: spacing.sm,
  },
  content: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  leftSection: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
  },
  icon: {
    fontSize: 24,
  },
  info: {
    gap: 2,
  },
  rightSection: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
  },
  thumbnails: {
    flexDirection: "row",
  },
  thumbnail: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: "#FFF",
    overflow: "hidden",
  },
  thumbnailImage: {
    width: "100%",
    height: "100%",
  },
  thumbnailPlaceholder: {
    fontSize: 14,
    fontWeight: "600",
  },
  addButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
  },
  addButtonText: {
    fontSize: 20,
    fontWeight: "300",
  },
});
