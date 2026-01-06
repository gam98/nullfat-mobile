import { create } from "zustand";

import type {
  OnboardingActions,
  OnboardingState,
} from "@/features/onboarding/types";

type OnboardingStore = OnboardingState & OnboardingActions;

const initialState: OnboardingState = {
  currentStep: 0,
  biometrics: {
    sex: null,
    age: null,
    height: null,
    weight: null,
  },
  activityLevel: null,
  goalData: {
    goal: null,
    targetWeight: null,
    targetDate: null,
  },
  macroPlan: null,
  isCompleted: false,
};

export const useOnboardingStore = create<OnboardingStore>((set) => ({
  ...initialState,

  setBiometrics: (data) =>
    set((state) => ({
      biometrics: { ...state.biometrics, ...data },
    })),

  setActivityLevel: (level) => set({ activityLevel: level }),

  setGoalData: (data) =>
    set((state) => ({
      goalData: { ...state.goalData, ...data },
    })),

  setMacroPlan: (plan) => set({ macroPlan: plan }),

  nextStep: () => set((state) => ({ currentStep: state.currentStep + 1 })),

  prevStep: () =>
    set((state) => ({ currentStep: Math.max(0, state.currentStep - 1) })),

  goToStep: (step) => set({ currentStep: step }),

  complete: () => set({ isCompleted: true }),

  reset: () => set(initialState),
}));
