import { router } from "expo-router";
import { useCallback } from "react";

import { useAuthStore } from "@/store/auth-store";
import { ColorSchemePreference, useThemeStore } from "@/store/theme-store";

export function useProfileScreen() {
  const signOut = useAuthStore((state) => state.signOut);
  const colorScheme = useThemeStore((state) => state.colorScheme);
  const setColorScheme = useThemeStore((state) => state.setColorScheme);

  const handleSignOut = useCallback(() => {
    signOut();
  }, [signOut]);

  const handleConfigureProfile = useCallback(() => {
    router.push("/onboarding/biometrics" as never);
  }, []);

  const handleToggleTheme = useCallback(() => {
    const themeOrder: ColorSchemePreference[] = ["system", "light", "dark"];
    const currentIndex = themeOrder.indexOf(colorScheme);
    const nextIndex = (currentIndex + 1) % themeOrder.length;
    setColorScheme(themeOrder[nextIndex]);
  }, [colorScheme, setColorScheme]);

  const getThemeLabel = useCallback((): string => {
    switch (colorScheme) {
      case "light":
        return "Claro";
      case "dark":
        return "Oscuro";
      case "system":
      default:
        return "Sistema";
    }
  }, [colorScheme]);

  return {
    // State
    colorScheme,

    // Handlers
    handleSignOut,
    handleConfigureProfile,
    handleToggleTheme,
    getThemeLabel,
  };
}
