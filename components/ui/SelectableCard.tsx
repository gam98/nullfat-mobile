import { ReactNode } from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";

import { useAppTheme } from "@/hooks/use-app-theme";

import { Text } from "./Text/Text";

interface SelectableCardProps {
  title: string;
  description?: string;
  icon?: ReactNode;
  selected?: boolean;
  onPress: () => void;
}

export function SelectableCard({
  title,
  description,
  icon,
  selected = false,
  onPress,
}: SelectableCardProps) {
  const colors = useAppTheme();

  return (
    <TouchableOpacity
      style={[
        styles.container,
        {
          backgroundColor: selected
            ? `${colors.brand.primary}15`
            : colors.background.card,
          borderColor: selected ? colors.brand.primary : colors.border,
        },
      ]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      {icon && <View style={styles.iconContainer}>{icon}</View>}
      <View style={styles.textContainer}>
        <Text
          variant="body"
          style={[
            styles.title,
            { color: selected ? colors.brand.primary : colors.text.primary },
          ]}
        >
          {title}
        </Text>
        {description && (
          <Text
            variant="caption"
            style={[styles.description, { color: colors.text.secondary }]}
          >
            {description}
          </Text>
        )}
      </View>
      <View
        style={[
          styles.radio,
          {
            borderColor: selected ? colors.brand.primary : colors.border,
          },
        ]}
      >
        {selected && (
          <View
            style={[
              styles.radioInner,
              { backgroundColor: colors.brand.primary },
            ]}
          />
        )}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    borderRadius: 12,
    borderWidth: 2,
    marginBottom: 12,
  },
  iconContainer: {
    marginRight: 12,
  },
  textContainer: {
    flex: 1,
  },
  title: {
    fontWeight: "600",
    fontSize: 16,
  },
  description: {
    marginTop: 2,
    fontSize: 13,
  },
  radio: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    justifyContent: "center",
    alignItems: "center",
  },
  radioInner: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
});
