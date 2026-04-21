import { api } from "@/lib/api";

import type { Food, FoodCategory, FoodSearchParams } from "../types";

type FoodApiResponse = Omit<Food, "id" | "servingSize"> & {
  id: string | number;
  servingSize: string | number;
};

const normalizeFood = (food: FoodApiResponse): Food => ({
  ...food,
  id: String(food.id),
  servingSize: String(food.servingSize),
});

export interface FoodSearchResponse {
  foods: Food[];
  total: number;
  page: number;
  totalPages: number;
}

export const foodsApi = {
  // Search foods with optional filters
  searchFoods: async (params: FoodSearchParams) => {
    const queryParams = new URLSearchParams();

    if (params.query) queryParams.append("q", params.query);
    if (params.categoryId) queryParams.append("categoryId", params.categoryId);
    if (params.page) queryParams.append("page", params.page.toString());
    if (params.limit) queryParams.append("limit", params.limit.toString());

    const queryString = queryParams.toString();
    const url = `/foods/search${queryString ? `?${queryString}` : ""}`;

    return api.get<FoodSearchResponse>(url);
  },

  // Get food by ID
  getFoodById: async (id: string) => {
    const food = await api.get<FoodApiResponse>(`/foods/${id}`);
    return normalizeFood(food);
  },

  // Get food by barcode
  getFoodByBarcode: async (barcode: string) => {
    return api.get<Food>(`/foods/barcode/${barcode}`);
  },

  // Get all food categories
  getCategories: async () => {
    return api.get<FoodCategory[]>("/foods/categories");
  },

  // Get popular/recent foods
  getPopularFoods: async (limit = 10) => {
    return api.get<Food[]>(`/foods/popular?limit=${limit}`);
  },

  // Add custom food
  createCustomFood: async (food: Omit<Food, "id">) => {
    const createdFood = await api.post<FoodApiResponse>("/foods/custom", food);
    return normalizeFood(createdFood);
  },
};
