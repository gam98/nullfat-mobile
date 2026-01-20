import { useQuery } from "@tanstack/react-query";

import {
  dailyLogApi,
  DailySummary,
  GetSummaryRequest,
  SummaryPeriod,
} from "../api/daily-log-api";

interface UseGetDailySummaryOptions {
  enabled?: boolean;
}

export function useGetDailySummary(
  params: GetSummaryRequest = {},
  options: UseGetDailySummaryOptions = {},
) {
  const period = params.period ?? SummaryPeriod.DAILY;

  return useQuery({
    queryKey: ["daily-log", "summary", params.date, period],
    queryFn: () => dailyLogApi.getSummary(params),
    enabled: options.enabled ?? true,
  });
}

// Type guard to check if the response is a DailySummary
export function isDailySummary(
  summary: DailySummary | unknown,
): summary is DailySummary {
  return (
    typeof summary === "object" &&
    summary !== null &&
    "date" in summary &&
    "totalCalories" in summary &&
    !("dailySummaries" in summary)
  );
}
