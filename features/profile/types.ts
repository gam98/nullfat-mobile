import type { ActivityLevel, Goal, Sex } from "@/store/onboarding-store";

// Request types
export interface BiometricsData {
  sex: Sex;
  age: number;
  height: number; // meters
  weight: number; // kg
}

export interface GoalData {
  goal: Goal;
  targetWeight: number | null;
}

export interface MacroPlan {
  calories: number;
  protein: number;
  fats: number;
  carbs: number;
}

export interface CreateProfileRequest {
  biometrics: BiometricsData;
  activityLevel: ActivityLevel;
  goalData: GoalData;
  macroPlan: MacroPlan;
}

// Response types
export interface UserProfile {
  id: string;
  userId: string;
  biometrics: BiometricsData;
  activityLevel: ActivityLevel;
  goalData: GoalData;
  macroPlan: MacroPlan;
  createdAt: string;
  updatedAt: string;
}

export interface CreateProfileResponse {
  profile: UserProfile;
  message: string;
}
