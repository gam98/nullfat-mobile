import { useMutation, useQueryClient } from "@tanstack/react-query";

import { foodsApi } from "../api/foods-api";
import type { Food } from "../types";

export function useCreateFood() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: Omit<Food, "id">) => foodsApi.createCustomFood(data),
    onSuccess: () => {
      // Invalidate popular and search queries to include the new food
      queryClient.invalidateQueries({ queryKey: ["foods"] });
    },
  });
}
