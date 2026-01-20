import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import React from "react";
import { Pressable, Text as RNText, View } from "react-native";

import { Text } from "@/components/ui/Text/Text";
import { MealItem, MealType } from "@/features/meals/types";
import { useAppTheme } from "@/hooks/use-app-theme";

import { SwipeableEntryItem } from "../SwipeableEntryItem/SwipeableEntryItem";
import { styles } from "./styles";

export interface MealCardProps {
  type: MealType;
  totalCalories: number;
  items: MealItem[];
  isExpanded?: boolean;
  onToggleExpand?: () => void;
  onAddPress: () => void;
  onEditItem?: (item: MealItem) => void;
  onDeleteItem?: (item: MealItem) => void;
}

export function MealCard({
  type,
  totalCalories,
  items,
  isExpanded = false,
  onToggleExpand,
  onAddPress,
  onEditItem,
  onDeleteItem,
}: MealCardProps) {
  const colors = useAppTheme();

  const handleAddPress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onAddPress();
  };

  const handleToggleExpand = () => {
    if (items.length > 0 && onToggleExpand) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      onToggleExpand();
    }
  };

  const hasItems = items.length > 0;

  return (
    <View style={[styles.container, { backgroundColor: colors.background.card }]}>
      <Pressable onPress={handleToggleExpand} style={styles.content}>
        {/* Left side: Info */}
        <View style={styles.leftSection}>
          <View style={styles.info}>
            <View style={styles.headerRow}>
              <Text variant="subheading" style={{ color: colors.text.primary }}>
                {type}
              </Text>
              {hasItems && (
                <Ionicons
                  name={isExpanded ? "chevron-up" : "chevron-down"}
                  size={18}
                  color={colors.text.secondary}
                  style={styles.chevron}
                />
              )}
            </View>
            <Text variant="caption" style={{ color: colors.text.secondary }}>
              {totalCalories} kcal • {items.length} items
            </Text>
          </View>
        </View>

        {/* Right side: Add button */}
        <View style={styles.rightSection}>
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
      </Pressable>

      {/* Expanded content with swipeable items */}
      {isExpanded && hasItems && (
        <View
          style={[styles.expandedContent, { borderTopColor: colors.border }]}
        >
          {items.map((item) => (
            <SwipeableEntryItem
              key={item.id}
              item={item}
              onEdit={onEditItem ?? (() => {})}
              onDelete={onDeleteItem ?? (() => {})}
            />
          ))}
        </View>
      )}
    </View>
  );
}
