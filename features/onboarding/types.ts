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

// API Request/Response types
export interface BiometricsData {
  sex: Sex;
  age: number;
  height: number; // meters
  weight: number; // kg
}

export interface GoalDataRequest {
  goal: Goal;
  targetWeight: number | null;
}

export interface CreateProfileRequest {
  biometrics: BiometricsData;
  activityLevel: ActivityLevel;
  goalData: GoalDataRequest;
  macroPlan: MacroPlan;
}

export interface UserProfile {
  id: string;
  userId: string;
  biometrics: BiometricsData;
  activityLevel: ActivityLevel;
  goalData: GoalDataRequest;
  macroPlan: MacroPlan;
  createdAt: string;
  updatedAt: string;
}

export interface CreateProfileResponse {
  profile: UserProfile;
  message: string;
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