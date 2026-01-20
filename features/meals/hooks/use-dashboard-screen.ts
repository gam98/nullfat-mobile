import { useFocusEffect, useRouter } from "expo-router";
import { useCallback, useMemo, useState } from "react";

import { SummaryPeriod } from "../api/daily-log-api";
import { Meal } from "../types";
import { transformEntriesToMeals } from "../utils/transform-entries-to-meals";
import { useActiveNutritionalPlan } from "./use-active-nutritional-plan";
import { useGetDailySummary } from "./use-get-daily-summary";
import { useGetTodayLog } from "./use-get-today-log";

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
    (mealId: string) => {
      router.push(`/add-food?mealId=${mealId}`);
    },
    [router],
  );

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
    console.log("todayLog.entries -> ", todayLog.entries);
    return transformEntriesToMeals(todayLog.entries);
  }, [selectedPeriod, todayLog?.entries]);

  const isPending =
    isPendingPlan ||
    (selectedPeriod === SummaryPeriod.DAILY
      ? isPendingTodayLog
      : isPendingPeriodSummary);

  return {
    meals,
    nutritionGoals,
    currentNutrition,
    isPending,
    isRefreshing,
    selectedPeriod,
    setSelectedPeriod,
    handleAddMeal,
    handleAddFoodToMeal,
    handleRefresh,
  };
}
