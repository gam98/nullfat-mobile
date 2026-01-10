export type MealType = string; // Now a string for custom meal names

export interface MealItem {
  id: string;
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  servingSize?: string;
}

export interface Meal {
  id: string;
  type: MealType; // Now the custom name of the meal
  items: MealItem[];
  totalCalories: number;
  totalProtein: number;
  totalCarbs: number;
  totalFat: number;
}

export interface NutritionGoals {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
}

export interface NutritionProgress {
  current: number;
  goal: number;
  percentage: number;
}

// Removed fixed labels and icons since meals are now generic

