import { ActivityIndicator, Text, TouchableOpacity } from "react-native";

import { useColorScheme } from "@/hooks/use-color-scheme";
import { darkTheme, lightTheme } from "@/theme";

import { styles } from "./styles";
import type { ButtonProps } from "./types";

export function Button({
  title,
  variant = "primary",
  size = "md",
  loading = false,
  disabled,
  style,
  ...rest
}: ButtonProps) {
  const colorScheme = useColorScheme() ?? "light";
  const colors = colorScheme === "light" ? lightTheme : darkTheme;

  const getBackgroundColor = () => {
    if (disabled) return colors.input.background;
    switch (variant) {
      case "primary":
        return colors.brand.primary;
      case "secondary":
        return colors.input.background;
      case "outline":
      case "ghost":
        return "transparent";
      default:
        return colors.brand.primary;
    }
  };

  const getTextColor = () => {
    if (disabled) return colors.input.placeholder;
    switch (variant) {
      case "primary":
        return colors.text.inverted;
      case "secondary":
        return colors.text.primary;
      case "outline":
      case "ghost":
        return colors.brand.primary;
      default:
        return colors.text.inverted;
    }
  };

  const getBorderStyle = () => {
    if (variant === "outline") {
      return {
        borderWidth: 1,
        borderColor: disabled ? colors.border : colors.brand.primary,
      };
    }
    return {};
  };

  return (
    <TouchableOpacity
      style={[
        styles.base,
        styles[size],
        { backgroundColor: getBackgroundColor() },
        getBorderStyle(),
        style,
      ]}
      disabled={disabled || loading}
      activeOpacity={0.7}
      {...rest}
    >
      {loading ? (
        <ActivityIndicator color={getTextColor()} size="small" />
      ) : (
        <Text style={[styles.text, { color: getTextColor() }]}>{title}</Text>
      )}
    </TouchableOpacity>
  );
}
