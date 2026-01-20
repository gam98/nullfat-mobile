import { useMutation, useQueryClient } from "@tanstack/react-query";

import { dailyLogApi } from "../api/daily-log-api";

const TODAY_LOG_QUERY_KEY = ["daily-log", "today"];

export function useDeleteEntry() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => dailyLogApi.deleteEntry(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: TODAY_LOG_QUERY_KEY });
    },
  });
}
