export type Sex = "male" | "female";

export type ActivityLevel = "sedentary" | "light" | "moderate" | "high";

export type Goal = "lose" | "maintain" | "gain";

export interface BiometricData {
  sex: Sex | null;
  age: number | null;
  height: number | null;// in meters
  weight: number | null; // in kg
}

export interface GoalData {
  goal: Goal | null;
  targetWeight: number | null; // in kg
  targetDate: Date | null;
}
export interface CreateNutritionalPlanRequest {
  sex: Sex;
  age: number;
  height: number; // meters
  weight: number; // kg
  goal: Goal;
  targetWeight: number;
  activityLevel: ActivityLevel;
}

export interface CreateNutritionalPlanResponse {
  userId: string;
  sex: Sex;
  age: number;
  height: number; 
  weight: number; 
  activityLevel: ActivityLevel;
  goal: Goal;
  targetWeight: number;
  bmr: number;
  tdee: number;
  calories: number;
  protein: number; 
  fats: number; 
  carbs: number; 
  isActive: boolean;
}

export interface MacroPlan {
  calories: number;
  protein: number; // grams
  fats: number; // grams
  carbs: number; // grams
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