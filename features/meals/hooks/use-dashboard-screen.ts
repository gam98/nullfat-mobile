import { useFocusEffect, useRouter } from "expo-router";
import { useCallback, useMemo, useState } from "react";

import { DailyLogEntry, SummaryPeriod } from "../api/daily-log-api";
import { Meal, MealItem } from "../types";
import { transformEntriesToMeals } from "../utils/transform-entries-to-meals";
import { useActiveNutritionalPlan } from "./use-active-nutritional-plan";
import { useDeleteEntry } from "./use-delete-entry";
import { useGetDailySummary } from "./use-get-daily-summary";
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

export function useDashboardScreen() {
  const router = useRouter();
  const [selectedPeriod, setSelectedPeriod] = useState<SummaryPeriod>(
    SummaryPeriod.DAILY,
  );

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

  // Use /daily-log for today (DAILY period)
  const {
    data: todayLog,
    isPending: isPendingTodayLog,
    refetch: refetchTodayLog,
  } = useGetTodayLog();

  // Use /daily-log/summary for other periods (weekly, monthly, yearly)
  const isOtherPeriod = selectedPeriod !== SummaryPeriod.DAILY;
  const {
    data: periodSummary,
    isPending: isPendingPeriodSummary,
    refetch: refetchPeriodSummary,
  } = useGetDailySummary(
    { period: selectedPeriod },
    { enabled: isOtherPeriod },
  );

  // Entry mutations
  const updateEntryMutation = useUpdateEntry();
  const deleteEntryMutation = useDeleteEntry();

  useFocusEffect(
    useCallback(() => {
      refetchPlan();
      if (selectedPeriod === SummaryPeriod.DAILY) {
        refetchTodayLog();
      } else {
        refetchPeriodSummary();
      }
    }, [refetchPlan, refetchTodayLog, refetchPeriodSummary, selectedPeriod]),
  );

  // Pull-to-refresh state
  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleRefresh = useCallback(async () => {
    setIsRefreshing(true);
    try {
      await Promise.all([
        refetchPlan(),
        selectedPeriod === SummaryPeriod.DAILY
          ? refetchTodayLog()
          : refetchPeriodSummary(),
      ]);
    } finally {
      setIsRefreshing(false);
    }
  }, [refetchPlan, refetchTodayLog, refetchPeriodSummary, selectedPeriod]);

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

  // Derive current nutrition from API
  const currentNutrition = useMemo(() => {
    if (selectedPeriod === SummaryPeriod.DAILY) {
      if (!todayLog) return DEFAULT_NUTRITION;
      return {
        calories: Number(todayLog.totalCalories),
        protein: Number(todayLog.totalProtein),
        carbs: Number(todayLog.totalCarbs),
        fat: Number(todayLog.totalFat),
      };
    }

    // For other periods, use averages from period summary
    if (!periodSummary || !("averageCalories" in periodSummary)) {
      return DEFAULT_NUTRITION;
    }

    return {
      calories: Math.round(periodSummary.averageCalories),
      protein: Math.round(periodSummary.averageProtein),
      carbs: Math.round(periodSummary.averageCarbs),
      fat: Math.round(periodSummary.averageFat),
    };
  }, [selectedPeriod, todayLog, periodSummary]);

  // Derive meals from API entries (only for DAILY period)
  const meals: Meal[] = useMemo(() => {
    if (selectedPeriod !== SummaryPeriod.DAILY || !todayLog?.entries) {
      return [];
    }
    return transformEntriesToMeals(todayLog.entries);
  }, [selectedPeriod, todayLog?.entries]);

  const isPending =
    isPendingPlan ||
    (selectedPeriod === SummaryPeriod.DAILY
      ? isPendingTodayLog
      : isPendingPeriodSummary);

  return {
    // Data
    meals,
    nutritionGoals,
    currentNutrition,
    isPending,
    isRefreshing,
    selectedPeriod,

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
    setSelectedPeriod,
    handleAddMeal,
    handleAddFoodToMeal,
    handleRefresh,
  };
}
