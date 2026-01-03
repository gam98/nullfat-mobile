import { ThemeProvider } from "@react-navigation/native";
import { SplashScreen, Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import "react-native-reanimated";

import { useColorScheme } from "@/hooks/use-color-scheme";
import { useAuthStore } from "@/store/auth-store";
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
  const colorScheme = useColorScheme();
  const isHydrated = useAuthStore((state) => state.isHydrated);

  // Hide splash screen when auth state is loaded
  if (isHydrated) {
    SplashScreen.hideAsync();
  }

  return (
    <ThemeProvider
      value={
        colorScheme === "dark" ? NavigationDarkTheme : NavigationLightTheme
      }
    >
      <RootNavigator />
      <StatusBar style={colorScheme === "dark" ? "light" : "dark"} />
    </ThemeProvider>
  );
}
