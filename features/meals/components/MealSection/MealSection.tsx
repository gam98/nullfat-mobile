import * as Haptics from "expo-haptics";
import React from "react";
import { Pressable, View } from "react-native";

import { IconSymbol } from "@/components/ui/icon-symbol";
import { Text } from "@/components/ui/Text/Text";
import { MealType } from "@/features/meals/types";
import { useAppTheme } from "@/hooks/use-app-theme";

import { styles } from "./styles";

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
          <Text variant="subheading" style={{ color: colors.text.primary }}>
            {type}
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
