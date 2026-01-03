import { Text as RNText } from "react-native";

import { useColorScheme } from "@/hooks/use-color-scheme";
import { darkTheme, lightTheme } from "@/theme";

import { styles } from "./styles";
import type { TextProps } from "./types";

export function Text({
  style,
  lightColor,
  darkColor,
  variant = "body",
  ...rest
}: TextProps) {
  const colorScheme = useColorScheme() ?? "light";
  const colors = colorScheme === "light" ? lightTheme : darkTheme;

  const color =
    colorScheme === "light"
      ? (lightColor ?? colors.text.primary)
      : (darkColor ?? colors.text.primary);

  return <RNText style={[{ color }, styles[variant], style]} {...rest} />;
}
