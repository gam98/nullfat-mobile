import * as Haptics from "expo-haptics";
import React from "react";
import { Pressable } from "react-native";

import { Text } from "@/components/ui";
import { useAppTheme } from "@/hooks/use-app-theme";

import type { FoodCategory } from "../../types";
import { styles } from "./styles";

export interface CategoryChipProps {
  category: FoodCategory;
  isSelected: boolean;
  onPress: (category: FoodCategory) => void;
}

export function CategoryChip({
  category,
  isSelected,
  onPress,
}: CategoryChipProps) {
  const colors = useAppTheme();

  const handlePress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onPress(category);
  };

  return (
    <Pressable
      onPress={handlePress}
      style={({ pressed }) => [
        styles.container,
        {
          backgroundColor: isSelected
            ? colors.brand.primary
            : colors.background.card,
          borderColor: isSelected ? colors.brand.primary : colors.border,
          opacity: pressed ? 0.7 : 1,
        },
      ]}
    >
      <Text
        variant="caption"
        style={{
          color: isSelected ? colors.text.inverted : colors.text.primary,
          fontWeight: "600",
        }}
      >
        {category.name}
      </Text>
    </Pressable>
  );
}
