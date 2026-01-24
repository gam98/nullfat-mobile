import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import { secureStorage } from "@/lib/secure-storage";

interface AuthState {
  session: string | null;
  user: { userId: string; email: string } | null;
  isLoading: boolean;
  isHydrated: boolean;
}

interface AuthActions {
  signIn: (token: string) => void;
  signOut: () => void;
  setUser: (user: { userId: string; email: string }) => void;
  setHydrated: () => void;
}

type AuthStore = AuthState & AuthActions;

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      session: null,
      user: null,
      isLoading: true,
      isHydrated: false,

      signIn: (token: string) => {
        set({ session: token, isLoading: false });
      },

      signOut: () => {
        set({ session: null, user: null, isLoading: false });
      },

      setUser: (user) => {
        set({ user });
      },

      setHydrated: () => {
        set({ isHydrated: true, isLoading: false });
      },
    }),
    {
      name: "auth-storage",
      storage: createJSONStorage(() => secureStorage),
      partialize: (state) => ({ session: state.session }),
      onRehydrateStorage: () => (state) => {
        state?.setHydrated();
      },
    }
  )
);
