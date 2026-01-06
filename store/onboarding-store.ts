import { create } from "zustand";

export type Sex = "male" | "female";
export type ActivityLevel = "sedentary" | "light" | "moderate" | "high";
export type Goal = "lose" | "maintain" | "gain";

interface BiometricData {
  sex: Sex | null;
  age: number | null;
  height: number | null; // in meters
  weight: number | null; // in kg
}

interface GoalData {
  goal: Goal | null;
  targetWeight: number | null; // in kg
  targetDate: Date | null;
}

interface MacroPlan {
  calories: number;
  protein: number; // in grams
  fats: number; // in grams
  carbs: number; // in grams
}

interface OnboardingState {
  currentStep: number;
  biometrics: BiometricData;
  activityLevel: ActivityLevel | null;
  goalData: GoalData;
  macroPlan: MacroPlan | null;
  isCompleted: boolean;
}

interface OnboardingActions {
  setBiometrics: (data: Partial<BiometricData>) => void;
  setActivityLevel: (level: ActivityLevel) => void;
  setGoalData: (data: Partial<GoalData>) => void;
  setMacroPlan: (plan: MacroPlan) => void;
  nextStep: () => void;
  prevStep: () => void;
  goToStep: (step: number) => void;
  complete: () => void;
  reset: () => void;
}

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
