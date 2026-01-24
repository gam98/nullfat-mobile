// Types for the statistics/progress feature

export interface PeriodSummary {
  period: "daily" | "weekly" | "monthly" | "yearly";
  startDate: string;
  endDate: string;
  calories: {
    consumed: number;
    target: number;
    average: number;
  };
  macros: {
    protein: { consumed: number; target: number };
    carbs: { consumed: number; target: number };
    fats: { consumed: number; target: number };
  };
}

export interface WeightEntry {
  id: string;
  date: string;
  weight: number;
}

export interface ProgressData {
  weightHistory: WeightEntry[];
  periodSummaries: PeriodSummary[];
}

export type ChartPeriod = "weekly" | "monthly" | "yearly";
