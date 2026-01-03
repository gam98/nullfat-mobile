import { useState } from "react";
import { TextInput, View } from "react-native";

import { Text } from "@/components/ui/Text";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { darkTheme, lightTheme } from "@/theme";

import { styles } from "./styles";
import type { InputProps } from "./types";

export function Input({
  label,
  error,
  hint,
  style,
  onFocus,
  onBlur,
  ...rest
}: InputProps) {
  const [isFocused, setIsFocused] = useState(false);
  const colorScheme = useColorScheme() ?? "light";
  const colors = colorScheme === "light" ? lightTheme : darkTheme;

  const getBorderColor = () => {
    if (error) return colors.status.error;
    if (isFocused) return colors.brand.primary;
    return colors.border;
  };

  return (
    <View style={styles.container}>
      {label && (
        <Text variant="caption" style={styles.label}>
          {label}
        </Text>
      )}
      <TextInput
        style={[
          styles.input,
          {
            backgroundColor: colors.input.background,
            borderColor: getBorderColor(),
            color: colors.text.primary,
          },
          style,
        ]}
        placeholderTextColor={colors.input.placeholder}
        onFocus={(e) => {
          setIsFocused(true);
          onFocus?.(e);
        }}
        onBlur={(e) => {
          setIsFocused(false);
          onBlur?.(e);
        }}
        {...rest}
      />
      {error && (
        <Text
          variant="caption"
          style={[styles.error, { color: colors.status.error }]}
        >
          {error}
        </Text>
      )}
      {hint && !error && (
        <Text
          variant="caption"
          style={[styles.hint, { color: colors.text.secondary }]}
        >
          {hint}
        </Text>
      )}
    </View>
  );
}
