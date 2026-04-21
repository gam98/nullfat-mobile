import { zodResolver } from "@hookform/resolvers/zod";
import * as Haptics from "expo-haptics";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";

import { useToast } from "@/hooks/use-toast";
import { formatDateToISO } from "@/lib/date-utils";
import { ApiError } from "@/lib/api";

import type { DailyLogEntry } from "../api/daily-log-api";
import { foodEntrySchema, type FoodEntryFormData } from "../schemas";
import type { AdjustedNutrients, Food } from "../types";
import { useAddMealEntry } from "./use-add-meal-entry";
import { useGetTodayLog } from "./use-get-today-log";
import { useFoodById } from "./use-search-foods";
import { useUpdateEntry } from "./use-update-entry";

const MEAL_OPTIONS = ["Desayuno", "Almuerzo", "Cena", "Snack"];

export type FoodDetailViewState =
  | "loading"
  | "error"
  | "not-found"
  | "ready";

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
  const { foodId, entryId } = useLocalSearchParams<{
    foodId: string;
    entryId?: string;
  }>();
  const normalizedFoodId = useMemo(() => String(foodId ?? ""), [foodId]);

  // Determine if we're in edit mode
  const isEditMode = Boolean(entryId);

  // Custom meal input visibility state
  const [showCustomInput, setShowCustomInput] = useState(false);

  const { mutateAsync: addEntry, isPending: isAddLoading } = useAddMealEntry();
  const { mutateAsync: updateEntry, isPending: isUpdateLoading } =
    useUpdateEntry();
  const { data: todayLog } = useGetTodayLog();

  // Find entry if in edit mode
  const entry: DailyLogEntry | undefined = useMemo(() => {
    if (!isEditMode || !todayLog?.entries) return undefined;
    return todayLog.entries.find((e) => e.id === entryId);
  }, [isEditMode, todayLog?.entries, entryId]);

  // Fetch food detail by ID when not editing an existing entry
  const {
    data: foodById,
    isPending: isFoodByIdPending,
    isFetching: isFoodByIdFetching,
    isError: isFoodByIdError,
    error: foodByIdError,
    refetch: refetchFoodById,
  } = useFoodById(normalizedFoodId, !isEditMode && normalizedFoodId.length > 0);

  const food = useMemo(() => {
    // In edit mode, use food from entry
    if (isEditMode && entry) {
      return {
        id: entry.food.id,
        name: entry.food.name,
        calories: entry.food.calories,
        protein: entry.food.protein,
        carbs: entry.food.carbs,
        fat: entry.food.fat,
        servingSize: String(entry.food.servingSize),
        servingUnit: entry.food.servingUnit,
      } as Food;
    }
    return foodById;
  }, [foodById, isEditMode, entry]);

  const detailState = useMemo<FoodDetailViewState>(() => {
    if (isEditMode && entry) {
      return "ready";
    }

    if (isFoodByIdPending || (isFoodByIdFetching && !foodById)) {
      return "loading";
    }

    if (isFoodByIdError) {
      if (foodByIdError instanceof ApiError && foodByIdError.status === 404) {
        return "not-found";
      }

      return "error";
    }

    if (foodById) {
      return "ready";
    }

    if (!isEditMode && normalizedFoodId.length === 0) {
      return "not-found";
    }

    return "not-found";
  }, [
    isEditMode,
    entry,
    isFoodByIdPending,
    isFoodByIdFetching,
    foodById,
    isFoodByIdError,
    foodByIdError,
    normalizedFoodId,
  ]);

  const retryLoad = useCallback(() => {
    if (!isEditMode) {
      void refetchFoodById();
    }
  }, [isEditMode, refetchFoodById]);

  // React Hook Form setup
  const {
    control,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isValid },
  } = useForm<FoodEntryFormData>({
    resolver: zodResolver(foodEntrySchema),
    mode: "onChange",
    defaultValues: {
      quantity: "100",
      mealType: "Almuerzo",
    },
  });

  // Watch quantity for nutrient calculations
  const watchedQuantity = watch("quantity");
  const watchedMealType = watch("mealType");

  // Initialize form from entry in edit mode or food in add mode
  useEffect(() => {
    if (isEditMode && entry) {
      setValue("quantity", String(entry.quantity));
      if (entry.mealType) {
        setValue("mealType", entry.mealType);
        // Show custom input if meal type is not in standard options
        if (!MEAL_OPTIONS.includes(entry.mealType)) {
          setShowCustomInput(true);
        }
      }
    } else if (food && !isEditMode) {
      setValue("quantity", food.servingSize || "100");
    }
  }, [isEditMode, entry, food, setValue]);

  // Calculate adjusted nutrients
  const adjustedNutrients = useMemo(() => {
    if (!food) return { calories: 0, protein: 0, carbs: 0, fat: 0 };
    const qty = parseFloat(watchedQuantity) || 0;
    return calculateAdjustedNutrients(food, qty);
  }, [food, watchedQuantity]);

  // Check if mealType is a custom one (not in MEAL_OPTIONS)
  const isCustomMealType = useMemo(() => {
    return (
      watchedMealType !== "" && !MEAL_OPTIONS.includes(watchedMealType || "")
    );
  }, [watchedMealType]);

  // Handler for selecting a standard meal chip
  const handleMealChipPress = useCallback(
    (meal: string) => {
      setShowCustomInput(false);
      setValue("mealType", meal, { shouldValidate: true });
    },
    [setValue],
  );

  // Handler for pressing "Otro..." button
  const handleCustomMealPress = useCallback(() => {
    setShowCustomInput(true);
    setValue("mealType", "", { shouldValidate: true });
  }, [setValue]);

  // Handler for custom meal input change
  const handleCustomMealChange = useCallback(
    (customMeal: string) => {
      setValue("mealType", customMeal, { shouldValidate: true });
    },
    [setValue],
  );

  const onSubmit = useCallback(
    async (data: FoodEntryFormData) => {
      if (!food) return;

      const qty = parseFloat(data.quantity);

      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);

      if (isEditMode && entryId) {
        // Update existing entry
        const result = await updateEntry({
          id: entryId,
          data: { quantity: qty, mealType: data.mealType },
        });

        if (result) {
          toast.success(`${food.name} actualizado`);
          router.back();
        }
      } else {
        // Create new entry
        const result = await addEntry({
          date: formatDateToISO(new Date()),
          foodId: food.id,
          quantity: qty,
          mealType: data.mealType,
        });

        if (result) {
          toast.success(`${food.name} agregado a ${data.mealType}`);
          router.dismissAll();
        }
      }
    },
    [food, isEditMode, entryId, addEntry, updateEntry, toast, router],
  );

  const handleBack = useCallback(() => {
    router.back();
  }, [router]);

  const isLoading = isAddLoading || isUpdateLoading;
  const canSubmit = isValid && detailState === "ready";

  return {
    // Form
    control,
    errors,
    isValid,
    // Data
    food,
    detailState,
    adjustedNutrients,
    mealOptions: MEAL_OPTIONS,
    watchedMealType,
    // UI State
    showCustomInput,
    isCustomMealType,
    isLoading,
    isEditMode,
    canSubmit,
    // Handlers
    handleMealChipPress,
    handleCustomMealPress,
    handleCustomMealChange,
    onSubmit: handleSubmit(onSubmit),
    handleBack,
    retryLoad,
  };
}
