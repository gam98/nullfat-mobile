export type Sex = "male" | "female";

export type ActivityLevel = "sedentary" | "light" | "moderate" | "high";

export type Goal = "lose" | "maintain" | "gain";

export interface BiometricData {
  sex: Sex | null;
  age: number | null;
  height: number | null; // in meters
  weight: number | null; // in kg
}

export interface GoalData {
  goal: Goal | null;
  targetWeight: number | null; // in kg
  targetDate: Date | null;
}

export interface MacroPlan {
  calories: number;
  protein: number; // in grams
  fats: number; // in grams
  carbs: number; // in grams
}

export interface OnboardingState {
  currentStep: number;
  biometrics: BiometricData;
  activityLevel: ActivityLevel | null;
  goalData: GoalData;
  macroPlan: MacroPlan | null;
  isCompleted: boolean;
}

export interface OnboardingActions {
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

export type OnboardingStore = OnboardingState & OnboardingActions;