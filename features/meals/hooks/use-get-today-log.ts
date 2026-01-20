import { useQuery } from "@tanstack/react-query";

import { DailyLog, dailyLogApi } from "../api/daily-log-api";

export function useGetTodayLog() {
  return useQuery<DailyLog>({
    queryKey: ["daily-log", "today"],
    queryFn: () => dailyLogApi.getTodayLog(),
  });
}
