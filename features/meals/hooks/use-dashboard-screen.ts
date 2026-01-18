import { useFocusEffect, useRouter } from "expo-router";
import { useCallback, useEffect } from "react";

import { useMealsStore } from "@/store/meals-store";

import { useActiveNutritionalPlan } from "./use-active-nutritional-plan";

export function useDashboardScreen() {
  const router = useRouter();

  const { meals, nutritionGoals, getCurrentNutrition, setNutritionGoals } =
    useMealsStore();
  const currentNutrition = getCurrentNutrition();

  const {
    data: activeNutritionalPlan,
    isPending,
    refetch,
  } = useActiveNutritionalPlan();

  // Sync nutritional plan data with the store when it loads
  useEffect(() => {
    if (activeNutritionalPlan) {
      setNutritionGoals({
        calories: activeNutritionalPlan.calories,
        protein: activeNutritionalPlan.protein,
        carbs: activeNutritionalPlan.carbs,
        fat: activeNutritionalPlan.fats,
      });
    }
  }, [activeNutritionalPlan, setNutritionGoals]);

  // Refetch nutritional plan when screen gains focus (e.g., navigating back)
  useFocusEffect(
    useCallback(() => {
      refetch();
    }, [refetch]),
  );

  const handleAddMeal = useCallback(() => {
    router.push("/add-food");
  }, [router]);

  const handleAddFoodToMeal = useCallback(
    (mealId: string) => {
      // Navigate to food search with specific meal ID
      router.push(`/add-food?mealId=${mealId}`);
    },
    [router],
  );

  return {
    meals,
    nutritionGoals,
    currentNutrition,
    isPending,
    handleAddMeal,
    handleAddFoodToMeal,
  };
}
