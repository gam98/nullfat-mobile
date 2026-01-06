import type { ActivityLevel, Goal, Sex } from "@/features/onboarding/types";

interface CalculateTDEEParams {
  sex: Sex;
  age: number;
  height: number; // meters
  weight: number; // kg
  activityLevel: ActivityLevel;
}

interface CalculateMacrosParams extends CalculateTDEEParams {
  goal: Goal;
  targetWeight?: number;
}

interface MacroResult {
  tdee: number;
  calories: number;
  protein: number;
  fats: number;
  carbs: number;
}

// Activity level multipliers for TDEE calculation
const ACTIVITY_MULTIPLIERS: Record<ActivityLevel, number> = {
  sedentary: 1.2, // Little or no exercise
  light: 1.375, // Light exercise 1-3 days/week
  moderate: 1.55, // Moderate exercise 3-5 days/week
  high: 1.725, // Hard exercise 6-7 days/week
};

// Caloric adjustments based on goal
const GOAL_ADJUSTMENTS: Record<Goal, number> = {
  lose: -500, // 500 kcal deficit for ~0.5kg/week loss
  maintain: 0,
  gain: 300, // 300 kcal surplus for lean gains
};

/**
 * Calculate Basal Metabolic Rate using Mifflin-St Jeor equation
 * This is considered more accurate than Harris-Benedict
 */
export function calculateBMR(
  sex: Sex,
  weight: number,
  height: number,
  age: number
): number {
  const heightCm = height * 100; // Convert meters to cm

  if (sex === "male") {
    // Men: BMR = 10 × weight(kg) + 6.25 × height(cm) − 5 × age(y) + 5
    return 10 * weight + 6.25 * heightCm - 5 * age + 5;
  } else {
    // Women: BMR = 10 × weight(kg) + 6.25 × height(cm) − 5 × age(y) − 161
    return 10 * weight + 6.25 * heightCm - 5 * age - 161;
  }
}

/**
 * Calculate Total Daily Energy Expenditure
 */
export function calculateTDEE(params: CalculateTDEEParams): number {
  const { sex, age, height, weight, activityLevel } = params;
  const bmr = calculateBMR(sex, weight, height, age);
  const multiplier = ACTIVITY_MULTIPLIERS[activityLevel];

  return Math.round(bmr * multiplier);
}

/**
 * Calculate recommended daily calories and macros based on goal
 */
export function calculateMacros(params: CalculateMacrosParams): MacroResult {
  const tdee = calculateTDEE(params);
  const adjustment = GOAL_ADJUSTMENTS[params.goal];
  const targetCalories = Math.round(tdee + adjustment);

  // Protein: 2g per kg of body weight (high protein for body composition)
  const proteinGrams = Math.round(params.weight * 2);
  const proteinCalories = proteinGrams * 4;

  // Fats: 25% of total calories
  const fatCalories = Math.round(targetCalories * 0.25);
  const fatGrams = Math.round(fatCalories / 9);

  // Carbs: remaining calories
  const carbCalories = targetCalories - proteinCalories - fatCalories;
  const carbGrams = Math.round(carbCalories / 4);

  return {
    tdee,
    calories: targetCalories,
    protein: proteinGrams,
    fats: fatGrams,
    carbs: Math.max(0, carbGrams), // Ensure non-negative
  };
}
