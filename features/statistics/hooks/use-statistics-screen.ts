import { useCallback, useMemo, useState } from "react";

import { SummaryPeriod } from "@/features/meals/api/daily-log-api";
import { useActiveNutritionalPlan } from "@/features/meals/hooks/use-active-nutritional-plan";
import { useGetDailySummary } from "@/features/meals/hooks/use-get-daily-summary";

export function useStatisticsScreen() {
  const [selectedPeriod, setSelectedPeriod] = useState<SummaryPeriod>(SummaryPeriod.WEEKLY);

  // Fetch active nutritional plan for goals
  const { data: nutritionalPlan } = useActiveNutritionalPlan();

  // Fetch summary data
  const { data: periodSummary, isPending } = useGetDailySummary({
    period: selectedPeriod,
  });

  const handlePeriodChange = useCallback((period: SummaryPeriod) => {
    setSelectedPeriod(period);
  }, []);

  const getPeriodLabel = useCallback((period: SummaryPeriod): string => {
    switch (period) {
      case SummaryPeriod.WEEKLY:
        return "Esta semana";
      case SummaryPeriod.MONTHLY:
        return "Este mes";
      case SummaryPeriod.YEARLY:
        return "Este año";
      default:
        return "Resumen";
    }
  }, []);

  const periodOptions: { key: SummaryPeriod; label: string }[] = [
    { key: SummaryPeriod.WEEKLY, label: "Semanal" },
    { key: SummaryPeriod.MONTHLY, label: "Mensual" },
    { key: SummaryPeriod.YEARLY, label: "Anual" },
  ];

  // Derive display data
  const summaryData = useMemo(() => {
    // Default values if no data or pending
    const defaults = {
        calories: { consumed: 0, target: 0, average: 0 },
        macros: {
            protein: { consumed: 0, target: 0, percentage: 0 },
            carbs: { consumed: 0, target: 0, percentage: 0 },
            fats: { consumed: 0, target: 0, percentage: 0 },
        }
    };

    if (!periodSummary || !('averageCalories' in periodSummary)) return defaults;

    // Goals from plan or defaults
    const goals = {
        calories: nutritionalPlan?.calories ?? 2000,
        protein: nutritionalPlan?.protein ?? 150,
        carbs: nutritionalPlan?.carbs ?? 200,
        fats: nutritionalPlan?.fats ?? 60,
    };

    // Calculate percentages based on AVERAGES (since we are looking at period performance vs daily goals)
    const getPercentage = (current: number, target: number) => {
        if (target === 0) return 0;
        return Math.min(Math.round((current / target) * 100), 100);
    };

    return {
        calories: {
            // For period view, "consumed" usually implies the average daily consumption 
            // vs the daily target to see how well they are doing on average.
            consumed: Math.round(periodSummary.averageCalories), 
            target: goals.calories,
            average: Math.round(periodSummary.averageCalories),
        },
        macros: {
            protein: {
                consumed: Math.round(periodSummary.averageProtein),
                target: goals.protein,
                percentage: getPercentage(periodSummary.averageProtein, goals.protein)
            },
            carbs: {
                consumed: Math.round(periodSummary.averageCarbs),
                target: goals.carbs,
                percentage: getPercentage(periodSummary.averageCarbs, goals.carbs)
            },
            fats: {
                consumed: Math.round(periodSummary.averageFat),
                target: goals.fats,
                percentage: getPercentage(periodSummary.averageFat, goals.fats)
            }
        }
    };
  }, [periodSummary, nutritionalPlan]);

  return {
    // State
    selectedPeriod,
    summaryData,
    periodOptions,
    isPending,

    // Handlers
    handlePeriodChange,
    getPeriodLabel,
  };
}
