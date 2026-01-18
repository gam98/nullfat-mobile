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

// Food search types
export interface Food {
  id: string;
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  servingSize: string;
  servingUnit: string;
  category?: string;
  brand?: string;
  barcode?: string;
}

export interface FoodCategory {
  id: string;
  name: string;
  icon?: string;
}

export interface FoodSearchParams {
  query?: string;
  categoryId?: string;
  page?: number;
  limit?: number;
}

export interface ActiveNutritionalPlanResponse {
  userId: string;
  calories: number;
  protein: number;
  fats: number;
  carbs: number;
  isActive: boolean;
}

export interface AdjustedNutrients {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
}
