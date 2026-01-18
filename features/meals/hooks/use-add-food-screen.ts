import { useRouter } from "expo-router";
import { useCallback, useState } from "react";

import { useDebounce } from "@/hooks/use-debounce";

import type { FoodCategory } from "../types";
import {
  useFoodCategories,
  usePopularFoods,
  useSearchFoods,
} from "./use-search-foods";

export function useAddFoodScreen() {
  const router = useRouter();

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<
    string | undefined
  >();
  const debouncedSearch = useDebounce(searchQuery, 500);

  const { data: categories, isLoading: categoriesLoading } =
    useFoodCategories();
  const { data: popularFoods, isLoading: popularLoading } = usePopularFoods();

  const shouldSearch = debouncedSearch.length > 0 || Boolean(selectedCategory);
  const {
    data: searchResults,
    isLoading: searchLoading,
    isFetching: searchFetching,
  } = useSearchFoods(
    {
      query: debouncedSearch || undefined,
      categoryId: selectedCategory,
      limit: 20,
    },
    shouldSearch,
  );

  const handleCategoryPress = useCallback((category: FoodCategory) => {
    setSelectedCategory((prev) =>
      prev === category.id ? undefined : category.id,
    );
  }, []);

  const handleCreateFood = useCallback(() => {
    router.push("/create-food");
  }, [router]);

  const foodsToDisplay = shouldSearch
    ? searchResults?.foods || []
    : popularFoods || [];

  const isLoading =
    (shouldSearch ? searchLoading : popularLoading) || categoriesLoading;
  const showEmptyState =
    !isLoading && searchQuery.length > 0 && foodsToDisplay.length === 0;

  return {
    searchQuery,
    selectedCategory,
    debouncedSearch,
    categories,
    popularFoods,
    searchResults,
    foodsToDisplay,
    isLoading,
    searchFetching,
    showEmptyState,
    shouldSearch,
    setSearchQuery,
    handleCategoryPress,
    handleCreateFood,
  };
}