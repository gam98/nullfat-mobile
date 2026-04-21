import { useQuery } from "@tanstack/react-query";

import { foodsApi } from "../api/foods-api";
import type { FoodSearchParams } from "../types";

export function useSearchFoods(params: FoodSearchParams, enabled = true) {
  return useQuery({
    queryKey: ["foods", "search", params],
    queryFn: () => foodsApi.searchFoods(params),
    enabled,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
}

export function useFoodCategories() {
  return useQuery({
    queryKey: ["foods", "categories"],
    queryFn: () => foodsApi.getCategories(),
    staleTime: 30 * 60 * 1000, // 30 minutes
  });
}

export function usePopularFoods(limit = 10) {
  return useQuery({
    queryKey: ["foods", "popular", limit],
    queryFn: () => foodsApi.getPopularFoods(limit),
    staleTime: 10 * 60 * 1000, // 10 minutes
  });
}

export function useFoodById(id: string, enabled = true) {
  const normalizedId = String(id ?? "");

  return useQuery({
    // Fuente canónica para FoodDetailScreen: detalle por identificador
    queryKey: ["foods", normalizedId],
    queryFn: () => foodsApi.getFoodById(normalizedId),
    enabled: enabled && normalizedId.length > 0,
  });
}
