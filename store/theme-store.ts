import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import { secureStorage } from "@/lib/secure-storage";

export type ColorSchemePreference = "light" | "dark" | "system";

interface ThemeState {
  colorScheme: ColorSchemePreference;
}

interface ThemeActions {
  setColorScheme: (scheme: ColorSchemePreference) => void;
}

type ThemeStore = ThemeState & ThemeActions;

export const useThemeStore = create<ThemeStore>()(
  persist(
    (set) => ({
      colorScheme: "system",

      setColorScheme: (scheme: ColorSchemePreference) => {
        set({ colorScheme: scheme });
      },
    }),
    {
      name: "theme-storage",
      storage: createJSONStorage(() => secureStorage),
    }
  )
);
