import { create } from "zustand";

import {
  Meal,
  MealItem,
  NutritionGoals
} from "@/features/meals/types";

interface MealsState {
  meals: Meal[];
  nutritionGoals: NutritionGoals;
  currentCalories: number;
  currentProtein: number;
  currentCarbs: number;
  currentFat: number;
}

interface MealsActions {
  addMealItem: (mealName: string, item: MealItem) => void;
  addFoodToMeal: (item: MealItem) => void;
  removeMealItem: (mealId: string, itemId: string) => void;
  setNutritionGoals: (goals: NutritionGoals) => void;
  resetDay: () => void;
  getMealByName: (name: string) => Meal | undefined;
  getCurrentNutrition: () => {
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
  };
}

type MealsStore = MealsState & MealsActions;

// Helper function to calculate totals
const calculateTotals = (meals: Meal[]) => {
  return meals.reduce(
    (acc, meal) => ({
      calories: acc.calories + meal.totalCalories,
      protein: acc.protein + meal.totalProtein,
      carbs: acc.carbs + meal.totalCarbs,
      fat: acc.fat + meal.totalFat,
    }),
    { calories: 0, protein: 0, carbs: 0, fat: 0 }
  );
};

// Helper function to calculate meal totals
const calculateMealTotals = (items: MealItem[]) => {
  return items.reduce(
    (acc, item) => ({
      totalCalories: acc.totalCalories + item.calories,
      totalProtein: acc.totalProtein + item.protein,
      totalCarbs: acc.totalCarbs + item.carbs,
      totalFat: acc.totalFat + item.fat,
    }),
    { totalCalories: 0, totalProtein: 0, totalCarbs: 0, totalFat: 0 }
  );
};

export const useMealsStore = create<MealsStore>((set, get) => ({
  // Initial state
  meals: [],
  nutritionGoals: {
    calories: 0,
    protein: 0,
    carbs: 0,
    fat: 0,
  },
  currentCalories: 0,
  currentProtein: 0,
  currentCarbs: 0,
  currentFat: 0,

  // Actions
  addMealItem: (mealName: string, item: MealItem) => {
    set((state) => {
      const existingMeal = state.meals.find((m) => m.type === mealName);

      let updatedMeals: Meal[];

      if (existingMeal) {
        // Add item to existing meal
        const updatedItems = [...existingMeal.items, item];
        const totals = calculateMealTotals(updatedItems);

        updatedMeals = state.meals.map((m) =>
          m.type === mealName
            ? {
                ...m,
                items: updatedItems,
                ...totals,
              }
            : m
        );
      } else {
        // Create new meal
        const totals = calculateMealTotals([item]);
        const newMeal: Meal = {
          id: `meal-${Date.now()}`,
          type: mealName,
          items: [item],
          ...totals,
        };
        updatedMeals = [...state.meals, newMeal];
      }

      const totals = calculateTotals(updatedMeals);

      return {
        meals: updatedMeals,
        currentCalories: totals.calories,
        currentProtein: totals.protein,
        currentCarbs: totals.carbs,
        currentFat: totals.fat,
      };
    });
  },

  addFoodToMeal: (item: MealItem) => {
    set((state) => {
      const updatedMeals = state.meals.map((meal) => {
        if (meal.id === item.id) {
          const updatedItems = [...meal.items, item];
          const totals = calculateMealTotals(updatedItems);
          return {
            ...meal,
            items: updatedItems,
            ...totals,
          };
        }
        return meal;
      });

      const totals = calculateTotals(updatedMeals);

      return {
        meals: updatedMeals,
        currentCalories: totals.calories,
        currentProtein: totals.protein,
        currentCarbs: totals.carbs,
        currentFat: totals.fat,
      };
    });
  },

  removeMealItem: (mealId: string, itemId: string) => {
    set((state) => {
      const updatedMeals = state.meals
        .map((meal) => {
          if (meal.id === mealId) {
            const updatedItems = meal.items.filter(
              (item) => item.id !== itemId
            );

            if (updatedItems.length === 0) {
              return null; // Remove meal if no items left
            }

            const totals = calculateMealTotals(updatedItems);
            return {
              ...meal,
              items: updatedItems,
              ...totals,
            };
          }
          return meal;
        })
        .filter((meal): meal is Meal => meal !== null);

      const totals = calculateTotals(updatedMeals);

      return {
        meals: updatedMeals,
        currentCalories: totals.calories,
        currentProtein: totals.protein,
        currentCarbs: totals.carbs,
        currentFat: totals.fat,
      };
    });
  },

  setNutritionGoals: (goals: NutritionGoals) => {
    set({ nutritionGoals: goals });
  },

  resetDay: () => {
    set({
      meals: [],
      currentCalories: 0,
      currentProtein: 0,
      currentCarbs: 0,
      currentFat: 0,
    });
  },

  getMealByName: (name: string) => {
    return get().meals.find((m) => m.type === name);
  },

  getCurrentNutrition: () => {
    const state = get();
    return {
      calories: state.currentCalories,
      protein: state.currentProtein,
      carbs: state.currentCarbs,
      fat: state.currentFat,
    };
  },
}));
