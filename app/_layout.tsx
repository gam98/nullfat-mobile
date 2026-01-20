import { ThemeProvider } from "@react-navigation/native";
import { QueryClientProvider } from "@tanstack/react-query";
import { SplashScreen, Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useColorScheme as useSystemColorScheme } from "react-native";
import "react-native-reanimated";
import Toast from "react-native-toast-message";

import { queryClient } from "@/lib/query-client";
import { toastConfig } from "@/lib/toast";
import { useAuthStore } from "@/store/auth-store";
import { useThemeStore } from "@/store/theme-store";
import {
    NavigationDarkTheme,
    NavigationLightTheme,
} from "@/theme/navigationTheme";

// Keep the splash screen visible while loading
SplashScreen.preventAutoHideAsync();

function RootNavigator() {
  const session = useAuthStore((state) => state.session);

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Protected guard={!!session}>
        <Stack.Screen name="(app)" />
      </Stack.Protected>
      <Stack.Protected guard={!session}>
        <Stack.Screen name="sign-in" />
        <Stack.Screen name="sign-up" />
      </Stack.Protected>
    </Stack>
  );
}

export default function RootLayout() {
  const systemColorScheme = useSystemColorScheme();
  const colorSchemePreference = useThemeStore((state) => state.colorScheme);
  const isHydrated = useAuthStore((state) => state.isHydrated);

  // Determine effective color scheme
  const effectiveColorScheme =
    colorSchemePreference === "system"
      ? systemColorScheme ?? "light"
      : colorSchemePreference;

  // Hide splash screen when auth state is loaded
  if (isHydrated) {
    SplashScreen.hideAsync();
  }

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider
        value={
          effectiveColorScheme === "dark"
            ? NavigationDarkTheme
            : NavigationLightTheme
        }
      >
        <RootNavigator />
        <StatusBar style={effectiveColorScheme === "dark" ? "light" : "dark"} />
        <Toast config={toastConfig} />
      </ThemeProvider>
    </QueryClientProvider>
  );
}

