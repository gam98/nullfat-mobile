import { api } from "@/lib/api";
import { getTodayISO } from "@/lib/date-utils";

export enum SummaryPeriod {
  DAILY = "daily",
  WEEKLY = "weekly",
  MONTHLY = "monthly",
  YEARLY = "yearly",
}

export interface CreateMealEntryRequest {
  date: string;
  foodId: string;
  quantity: number;
  mealType?: string;
}

// Food type for entries
export interface Food {
  id: string;
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  servingSize: number;
  servingUnit: string;
}

// Entry in a daily log
export interface DailyLogEntry {
  id: string;
  dailyLogId: string;
  foodId: string;
  food: Food;
  mealType?: string;
  quantity: number;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
}

// Daily log response from GET /daily-log
export interface DailyLog {
  id: string;
  date: string;
  userId: string;
  totalCalories: number;
  totalProtein: number;
  totalCarbs: number;
  totalFat: number;
  calorieGoal: number;
  proteinGoal: number;
  carbsGoal: number;
  fatGoal: number;
  entries: DailyLogEntry[];
}

// Legacy MealEntry for createEntry
export interface MealEntry {
  id: string;
  date: string;
  foodId: string;
  quantity: number;
  mealType?: string;
}

export interface GetSummaryRequest {
  date?: string;
  period?: SummaryPeriod;
}

export interface UpdateEntryRequest {
  quantity?: number;
  mealType?: string;
}

export interface DailySummary {
  date: string;
  totalCalories: number;
  totalProtein: number;
  totalCarbs: number;
  totalFat: number;
  calorieGoal: number;
  proteinGoal: number;
  carbsGoal: number;
  fatGoal: number;
  caloriePercentage: number;
  proteinPercentage: number;
  carbsPercentage: number;
  fatPercentage: number;
}

export interface PeriodSummary {
  period: string;
  startDate: string;
  endDate: string;
  averageCalories: number;
  averageProtein: number;
  averageCarbs: number;
  averageFat: number;
  totalDays: number;
  dailySummaries: DailySummary[];
}

export const dailyLogApi = {
  createEntry: async (data: CreateMealEntryRequest): Promise<MealEntry> => {
    return api.post<MealEntry>("/daily-log/entries", data);
  },

  getTodayLog: async (): Promise<DailyLog> => {
    const today = getTodayISO();
    return api.get<DailyLog>(`/daily-log?date=${today}`);
  },

  getSummary: async (
    params: GetSummaryRequest = {},
  ): Promise<DailySummary | PeriodSummary> => {
    const queryParams = new URLSearchParams();

    if (params.date) queryParams.append("date", params.date);
    if (params.period) queryParams.append("period", params.period);

    const queryString = queryParams.toString();
    const url = `/daily-log/summary${queryString ? `?${queryString}` : ""}`;

    return api.get<DailySummary | PeriodSummary>(url);
  },

  updateEntry: async (
    id: string,
    data: UpdateEntryRequest,
  ): Promise<DailyLogEntry> => {
    return api.patch<DailyLogEntry>(`/daily-log/entries/${id}`, data);
  },

  deleteEntry: async (id: string): Promise<void> => {
    return api.delete(`/daily-log/entries/${id}`);
  },
};

