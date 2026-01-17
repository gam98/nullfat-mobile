import { api } from "@/lib/api";
import { ActiveNutritionalPlanResponse } from "../types";

export async function getActiveNutritionalPlan() {
  return api.get<ActiveNutritionalPlanResponse>("/nutritional-plans/active");
}