import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import React, { useRef } from "react";
import { Pressable, View } from "react-native";
import { Swipeable } from "react-native-gesture-handler";

import { Text } from "@/components/ui";
import { useAppTheme } from "@/hooks/use-app-theme";

import type { MealItem } from "../../types";
import { styles } from "./styles";

export interface SwipeableEntryItemProps {
  item: MealItem;
  onEdit: (item: MealItem) => void;
  onDelete: (item: MealItem) => void;
}

export function SwipeableEntryItem({
  item,
  onEdit,
  onDelete,
}: SwipeableEntryItemProps) {
  const colors = useAppTheme();
  const swipeableRef = useRef<Swipeable>(null);

  const handleEdit = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    swipeableRef.current?.close();
    onEdit(item);
  };

  const handleDelete = () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
    swipeableRef.current?.close();
    onDelete(item);
  };

  const renderRightActions = () => (
    <View style={styles.actionsContainer}>
      <Pressable
        style={[styles.actionButton, styles.editButton]}
        onPress={handleEdit}
      >
        <Ionicons name="pencil" size={22} color="#FFFFFF" />
      </Pressable>
      <Pressable
        style={[styles.actionButton, styles.deleteButton]}
        onPress={handleDelete}
      >
        <Ionicons name="trash-outline" size={22} color="#FFFFFF" />
      </Pressable>
    </View>
  );

  return (
    <View style={styles.container}>
      <Swipeable
        ref={swipeableRef}
        renderRightActions={renderRightActions}
        rightThreshold={40}
        friction={2}
        overshootRight={false}
        onSwipeableWillOpen={() => {
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        }}
      >
        <View
          style={[
            styles.itemContent,
            { backgroundColor: colors.background.card },
          ]}
        >
          <View style={styles.leftContent}>
            <View style={styles.nameRow}>
              <View
                style={[
                  styles.quantityBadge,
                  { backgroundColor: colors.input.background },
                ]}
              >
                <Text
                  variant="caption"
                  style={{ color: colors.text.secondary, fontWeight: "600" }}
                >
                  {item.servingSize}
                </Text>
              </View>
              <Text
                variant="body"
                style={{ color: colors.text.primary, fontWeight: "500" }}
                numberOfLines={1}
              >
                {item.name}
              </Text>
            </View>
            <View style={styles.macrosRow}>
              <Text variant="caption" style={{ color: colors.text.secondary }}>
                P: {Math.round(item.protein)}g
              </Text>
              <Text variant="caption" style={{ color: colors.text.secondary }}>
                C: {Math.round(item.carbs)}g
              </Text>
              <Text variant="caption" style={{ color: colors.text.secondary }}>
                G: {Math.round(item.fat)}g
              </Text>
            </View>
          </View>

          <Text
            variant="body"
            style={{ color: colors.brand.primary, fontWeight: "700" }}
          >
            {Math.round(item.calories)} cal
          </Text>
        </View>
      </Swipeable>
    </View>
  );
}
