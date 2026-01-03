import { useTheme } from "@react-navigation/native";
import { Text as RNText } from "react-native";

import { useAppTheme } from "@/hooks/use-app-theme";

import { styles } from "./styles";
import type { TextProps } from "./types";

export function Text({
  style,
  lightColor,
  darkColor,
  variant = "body",
  ...rest
}: TextProps) {
  const { dark } = useTheme();
  const colors = useAppTheme();

  const color = dark
    ? darkColor ?? colors.text.primary
    : lightColor ?? colors.text.primary;

  return <RNText style={[{ color }, styles[variant], style]} {...rest} />;
}
