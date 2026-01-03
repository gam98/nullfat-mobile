import { DarkTheme, DefaultTheme, Theme } from "@react-navigation/native";

import { darkTheme, lightTheme } from "./colors";

export const NavigationLightTheme: Theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: lightTheme.brand.primary,
    background: lightTheme.background.main,
    card: lightTheme.background.card,
    text: lightTheme.text.primary,
    border: lightTheme.border,
    notification: lightTheme.status.error,
  },
};

export const NavigationDarkTheme: Theme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    primary: darkTheme.brand.primary,
    background: darkTheme.background.main,
    card: darkTheme.background.card,
    text: darkTheme.text.primary,
    border: darkTheme.border,
    notification: darkTheme.status.error,
  },
};
