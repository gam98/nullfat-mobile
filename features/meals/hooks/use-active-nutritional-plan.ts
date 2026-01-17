import { useQuery } from "@tanstack/react-query";

import { getActiveNutritionalPlan } from "../api/nutritional-plan-api";

export function useActiveNutritionalPlan() {
  return useQuery({
    queryKey: ["nutritional-plan", "active"],
    queryFn: () => getActiveNutritionalPlan(),
    staleTime: 5 * 60 * 1000, 
  });
}