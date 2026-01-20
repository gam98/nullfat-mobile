import * as Haptics from "expo-haptics";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useCallback, useMemo, useState } from "react";

import { useToast } from "@/hooks/use-toast";
import { formatDateToISO } from "@/lib/date-utils";

import type { AdjustedNutrients, Food } from "../types";
import { useAddMealEntry } from "./use-add-meal-entry";
import { useSearchFoods } from "./use-search-foods";

const MEAL_OPTIONS = ["Desayuno", "Almuerzo", "Cena", "Snack"];

const calculateAdjustedNutrients = (
  food: Food,
  quantity: number,
): AdjustedNutrients => {
  const baseSize = parseFloat(food.servingSize);
  if (baseSize === 0 || isNaN(baseSize)) {
    return {
      calories: food.calories,
      protein: food.protein,
      carbs: food.carbs,
      fat: food.fat,
    };
  }
  const ratio = quantity / baseSize;

  return {
    calories: Math.round(food.calories * ratio),
    protein: Math.round(food.protein * ratio * 10) / 10,
    carbs: Math.round(food.carbs * ratio * 10) / 10,
    fat: Math.round(food.fat * ratio * 10) / 10,
  };
};

export function useFoodDetailScreen() {
  const router = useRouter();
  const toast = useToast();
  const { foodId } = useLocalSearchParams<{ foodId: string }>();

  const { mutateAsync: addEntry, isPending: isLoading } = useAddMealEntry();

  // Fetch the food data
  const { data: searchResult } = useSearchFoods(
    { query: undefined, limit: 100 },
    true,
  );

  const food = useMemo(() => {
    return searchResult?.foods.find((f) => f.id === foodId);
  }, [searchResult, foodId]);

  // Local state
  const [quantity, setQuantity] = useState(food?.servingSize || "100");
  const [selectedMeal, setSelectedMeal] = useState<string>("Almuerzo");
  const [customMeal, setCustomMeal] = useState("");
  const [showCustomInput, setShowCustomInput] = useState(false);

  // Calculate adjusted nutrients
  const adjustedNutrients = useMemo(() => {
    if (!food) return { calories: 0, protein: 0, carbs: 0, fat: 0 };
    const qty = parseFloat(quantity) || 0;
    return calculateAdjustedNutrients(food, qty);
  }, [food, quantity]);

  const handleQuantityChange = useCallback((text: string) => {
    // Only allow numbers and decimal point
    const sanitized = text.replace(/[^0-9.]/g, "");
    setQuantity(sanitized);
  }, []);

  const handleMealSelect = useCallback((meal: string) => {
    setSelectedMeal(meal);
    setShowCustomInput(false);
    setCustomMeal("");
  }, []);

  const handleCustomMealPress = useCallback(() => {
    setShowCustomInput(true);
    setSelectedMeal("");
  }, []);

  const handleAddFood = useCallback(async () => {
    if (!food) return;

    const mealName = showCustomInput && customMeal ? customMeal : selectedMeal;
    if (!mealName) {
      toast.error("Selecciona una comida");
      return;
    }

    const qty = parseFloat(quantity) || 0;
    if (qty <= 0) {
      toast.error("Ingresa una cantidad válida");
      return;
    }

    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);

    // Call the API - error handling is in useAddMealEntry's onError
    const result = await addEntry({
      date: formatDateToISO(new Date()),
      foodId: food.id,
      quantity: qty,
      mealType: mealName,
    });

    if (result) {
      toast.success(`${food.name} agregado a ${mealName}`);
      router.dismissAll();
    }
  }, [
    food,
    quantity,
    selectedMeal,
    customMeal,
    showCustomInput,
    addEntry,
    toast,
    router,
  ]);

  const handleBack = useCallback(() => {
    router.back();
  }, [router]);

  return {
    food,
    quantity,
    selectedMeal,
    showCustomInput,
    customMeal,
    adjustedNutrients,
    mealOptions: MEAL_OPTIONS,
    isLoading,
    handleQuantityChange,
    handleMealSelect,
    handleCustomMealPress,
    handleAddFood,
    handleBack,
    setCustomMeal,
  };
}
