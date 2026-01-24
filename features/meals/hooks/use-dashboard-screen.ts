import { useFocusEffect, useRouter } from "expo-router";
import { useCallback, useMemo, useState } from "react";

import { DailyLogEntry } from "../api/daily-log-api";
import { Meal, MealItem } from "../types";
import { transformEntriesToMeals } from "../utils/transform-entries-to-meals";
import { useActiveNutritionalPlan } from "./use-active-nutritional-plan";
import { useDeleteEntry } from "./use-delete-entry";
import { useGetTodayLog } from "./use-get-today-log";
import { useUpdateEntry } from "./use-update-entry";

// Default goals when no data is available
const DEFAULT_GOALS = {
  calories: 2200,
  protein: 180,
  carbs: 220,
  fat: 60,
};

const DEFAULT_NUTRITION = {
  calories: 0,
  protein: 0,
  carbs: 0,
  fat: 0,
};

// Get greeting based on time of day
function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return "¡Buenos días!";
  if (hour < 18) return "¡Buenas tardes!";
  return "¡Buenas noches!";
}

// Get formatted date
function getFormattedDate(): string {
  const now = new Date();
  const options: Intl.DateTimeFormatOptions = {
    weekday: 'long',
    day: 'numeric',
    month: 'long'
  };
  const formatted = now.toLocaleDateString('es-ES', options);
  // Capitalize first letter
  return formatted.charAt(0).toUpperCase() + formatted.slice(1);
}

export function useDashboardScreen() {
  const router = useRouter();

  // Expandable MealCard state
  const [expandedMealId, setExpandedMealId] = useState<string | null>(null);

  // Modal states
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedEntry, setSelectedEntry] = useState<DailyLogEntry | null>(
    null,
  );
  const [selectedItem, setSelectedItem] = useState<MealItem | null>(null);

  const {
    data: activeNutritionalPlan,
    isPending: isPendingPlan,
    refetch: refetchPlan,
  } = useActiveNutritionalPlan();

  // Use /daily-log for today - always DAILY focused
  const {
    data: todayLog,
    isPending: isPendingTodayLog,
    refetch: refetchTodayLog,
  } = useGetTodayLog();

  // Entry mutations
  const updateEntryMutation = useUpdateEntry();
  const deleteEntryMutation = useDeleteEntry();

  useFocusEffect(
    useCallback(() => {
      refetchPlan();
      refetchTodayLog();
    }, [refetchPlan, refetchTodayLog]),
  );

  // Pull-to-refresh state
  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleRefresh = useCallback(async () => {
    setIsRefreshing(true);
    try {
      await Promise.all([refetchPlan(), refetchTodayLog()]);
    } finally {
      setIsRefreshing(false);
    }
  }, [refetchPlan, refetchTodayLog]);

  const handleAddMeal = useCallback(() => {
    router.push("/add-food");
  }, [router]);

  const handleAddFoodToMeal = useCallback(
    (mealType: string) => {
      router.push(`/add-food?mealType=${encodeURIComponent(mealType)}`);
    },
    [router],
  );

  // Toggle meal card expansion
  const handleToggleMealExpand = useCallback((mealId: string) => {
    setExpandedMealId((current) => (current === mealId ? null : mealId));
  }, []);

  // Find entry by MealItem id
  const findEntryByItemId = useCallback(
    (itemId: string): DailyLogEntry | null => {
      if (!todayLog?.entries) return null;
      return todayLog.entries.find((entry) => entry.id === itemId) ?? null;
    },
    [todayLog?.entries],
  );

  // Edit entry - navigate to FoodDetailScreen with entryId
  const handleEditItem = useCallback(
    (item: MealItem) => {
      router.push(`/food-detail?entryId=${item.id}`);
    },
    [router],
  );

  const handleSaveEdit = useCallback(
    async (id: string, quantity: number, mealType?: string) => {
      await updateEntryMutation.mutateAsync({
        id,
        data: { quantity, mealType },
      });
      setShowEditModal(false);
      setSelectedEntry(null);
    },
    [updateEntryMutation],
  );

  const handleCloseEditModal = useCallback(() => {
    setShowEditModal(false);
    setSelectedEntry(null);
  }, []);

  // Delete entry handlers
  const handleDeleteItem = useCallback(
    (item: MealItem) => {
      const entry = findEntryByItemId(item.id);
      if (entry) {
        setSelectedEntry(entry);
        setSelectedItem(item);
        setShowDeleteModal(true);
      }
    },
    [findEntryByItemId],
  );

  const handleConfirmDelete = useCallback(async () => {
    if (!selectedEntry) return;
    await deleteEntryMutation.mutateAsync(selectedEntry.id);
    setShowDeleteModal(false);
    setSelectedEntry(null);
    setSelectedItem(null);
  }, [selectedEntry, deleteEntryMutation]);

  const handleCloseDeleteModal = useCallback(() => {
    setShowDeleteModal(false);
    setSelectedEntry(null);
    setSelectedItem(null);
  }, []);

  // Derive goals from nutritional plan or API response
  const nutritionGoals = useMemo(() => {
    if (activeNutritionalPlan) {
      return {
        calories: activeNutritionalPlan.calories,
        protein: activeNutritionalPlan.protein,
        carbs: activeNutritionalPlan.carbs,
        fat: activeNutritionalPlan.fats,
      };
    }

    // Fallback to todayLog goals or defaults
    if (todayLog) {
      return {
        calories: todayLog.calorieGoal,
        protein: todayLog.proteinGoal,
        carbs: todayLog.carbsGoal,
        fat: todayLog.fatGoal,
      };
    }

    return DEFAULT_GOALS;
  }, [activeNutritionalPlan, todayLog]);

  // Derive current nutrition from API (only for today)
  const currentNutrition = useMemo(() => {
    if (!todayLog) return DEFAULT_NUTRITION;
    return {
      calories: Number(todayLog.totalCalories),
      protein: Number(todayLog.totalProtein),
      carbs: Number(todayLog.totalCarbs),
      fat: Number(todayLog.totalFat),
    };
  }, [todayLog]);

  // Derive meals from API entries
  const meals: Meal[] = useMemo(() => {
    if (!todayLog?.entries) return [];
    return transformEntriesToMeals(todayLog.entries);
  }, [todayLog?.entries]);

  // Greeting and date for header
  const greeting = getGreeting();
  const formattedDate = getFormattedDate();

  const isPending = isPendingPlan || isPendingTodayLog;

  return {
    // Header data
    greeting,
    formattedDate,
    
    // Nutrition data
    meals,
    nutritionGoals,
    currentNutrition,
    isPending,
    isRefreshing,

    // MealCard expansion
    expandedMealId,
    handleToggleMealExpand,

    // Edit modal
    showEditModal,
    selectedEntry,
    isUpdating: updateEntryMutation.isPending,
    handleEditItem,
    handleSaveEdit,
    handleCloseEditModal,

    // Delete modal
    showDeleteModal,
    selectedItem,
    isDeleting: deleteEntryMutation.isPending,
    handleDeleteItem,
    handleConfirmDelete,
    handleCloseDeleteModal,

    // Navigation
    handleAddMeal,
    handleAddFoodToMeal,
    handleRefresh,
  };
}
