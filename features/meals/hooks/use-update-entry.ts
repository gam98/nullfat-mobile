import { useMutation, useQueryClient } from "@tanstack/react-query";

import { dailyLogApi, UpdateEntryRequest } from "../api/daily-log-api";

const TODAY_LOG_QUERY_KEY = ["daily-log", "today"];

export function useUpdateEntry() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateEntryRequest }) =>
      dailyLogApi.updateEntry(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: TODAY_LOG_QUERY_KEY });
    },
  });
}
