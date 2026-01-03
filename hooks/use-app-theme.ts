import { useTheme } from "@react-navigation/native";

import { darkTheme, lightTheme, ThemeColors } from "@/theme";

export function useAppTheme(): ThemeColors {
  const { dark } = useTheme();
  return dark ? darkTheme : lightTheme;
}
