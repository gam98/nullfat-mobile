import * as SecureStore from "expo-secure-store";
import { Platform } from "react-native";
import { StateStorage } from "zustand/middleware";

/**
 * Secure storage adapter for Zustand persist middleware.
 * Uses expo-secure-store on native and localStorage on web.
 */
export const secureStorage: StateStorage = {
  getItem: async (name: string): Promise<string | null> => {
    if (Platform.OS === "web") {
      try {
        return localStorage.getItem(name);
      } catch {
        console.error("Local storage is unavailable");
        return null;
      }
    }
    return SecureStore.getItemAsync(name);
  },

  setItem: async (name: string, value: string): Promise<void> => {
    if (Platform.OS === "web") {
      try {
        localStorage.setItem(name, value);
      } catch {
        console.error("Local storage is unavailable");
      }
      return;
    }
    await SecureStore.setItemAsync(name, value);
  },

  removeItem: async (name: string): Promise<void> => {
    if (Platform.OS === "web") {
      try {
        localStorage.removeItem(name);
      } catch {
        console.error("Local storage is unavailable");
      }
      return;
    }
    await SecureStore.deleteItemAsync(name);
  },
};
