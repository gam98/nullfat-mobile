import { DailyLogEntry } from "../api/daily-log-api";
import { Meal, MealItem } from "../types";

/**
 * Transforms DailyLogEntry[] from API to Meal[] grouped by mealType
 * Entries without mealType are grouped under "Sin categoría"
 */
export function transformEntriesToMeals(entries: DailyLogEntry[]): Meal[] {
  const mealMap = new Map<
    string,
    {
      items: MealItem[];
      totals: { calories: number; protein: number; carbs: number; fat: number };
    }
  >();

  for (const entry of entries) {
    const mealType = entry.mealType ?? "Sin categoría";

    if (!mealMap.has(mealType)) {
      mealMap.set(mealType, {
        items: [],
        totals: { calories: 0, protein: 0, carbs: 0, fat: 0 },
      });
    }

    const meal = mealMap.get(mealType)!;

    // Transform entry to MealItem
    const mealItem: MealItem = {
      id: entry.id,
      name: entry.food.name,
      calories: Number(entry.calories),
      protein: Number(entry.protein),
      carbs: Number(entry.carbs),
      fat: Number(entry.fat),
      servingSize: `${entry.quantity}g`,
    };

    meal.items.push(mealItem);
    meal.totals.calories += mealItem.calories;
    meal.totals.protein += mealItem.protein;
    meal.totals.carbs += mealItem.carbs;
    meal.totals.fat += mealItem.fat;
  }

  // Convert map to Meal[]
  const meals: Meal[] = [];
  let index = 0;

  for (const [mealType, data] of mealMap.entries()) {
    meals.push({
      id: `meal-${index++}`,
      type: mealType,
      items: data.items,
      totalCalories: data.totals.calories,
      totalProtein: data.totals.protein,
      totalCarbs: data.totals.carbs,
      totalFat: data.totals.fat,
    });
  }

  return meals;
}
