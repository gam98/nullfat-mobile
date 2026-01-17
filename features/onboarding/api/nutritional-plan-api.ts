import { api } from "@/lib/api";

import type { CreateNutritionalPlanRequest, CreateNutritionalPlanResponse } from "../types";

export async function createNutritionalPlan(
  data: CreateNutritionalPlanRequest
): Promise<CreateNutritionalPlanResponse> {
  return api.post<CreateNutritionalPlanResponse>("/nutritional-plans", data);
}
