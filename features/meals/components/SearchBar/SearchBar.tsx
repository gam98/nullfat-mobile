import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, TextInput, View } from "react-native";

import { useAppTheme } from "@/hooks/use-app-theme";
import { spacing } from "@/theme";

export interface SearchBarProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  autoFocus?: boolean;
}

export function SearchBar({
  value,
  onChangeText,
  placeholder = "Buscar alimentos...",
  autoFocus = false,
}: SearchBarProps) {
  const colors = useAppTheme();

  return (
    <View
      style={[styles.container, { backgroundColor: colors.input.background }]}
    >
      <Ionicons
        name="search"
        size={20}
        color={colors.input.placeholder}
        style={styles.icon}
      />
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.input.placeholder}
        style={[styles.input, { color: colors.text.primary }]}
        autoFocus={autoFocus}
        autoCapitalize="none"
        autoCorrect={false}
        returnKeyType="search"
      />
      {value.length > 0 && (
        <Ionicons
          name="close-circle"
          size={20}
          color={colors.input.placeholder}
          style={styles.clearIcon}
          onPress={() => onChangeText("")}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: 12,
  },
  icon: {
    marginRight: spacing.sm,
  },
  input: {
    flex: 1,
    fontSize: 16,
    fontWeight: "400",
  },
  clearIcon: {
    marginLeft: spacing.sm,
  },
});
