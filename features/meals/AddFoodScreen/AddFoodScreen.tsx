import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useCallback, useState } from "react";
import { ActivityIndicator, FlatList, Pressable, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { Text } from "@/components/ui";
import { useAppTheme } from "@/hooks/use-app-theme";
import { useDebounce } from "@/hooks/use-debounce";

import { CategoryChip } from "../components/CategoryChip/CategoryChip";
import { FoodItem } from "../components/FoodItem/FoodItem";
import { SearchBar } from "../components/SearchBar/SearchBar";
import {
  useFoodCategories,
  usePopularFoods,
  useSearchFoods,
} from "../hooks/use-search-foods";
import type { FoodCategory } from "../types";

import { styles } from "./styles";

export function AddFoodScreen() {
  const colors = useAppTheme();
  const router = useRouter();


  // Search state
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | undefined>();
  const debouncedSearch = useDebounce(searchQuery, 500);

  // Data fetching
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
      category: selectedCategory,
      limit: 20,
    },
    shouldSearch
  );

  // Handlers
  const handleCategoryPress = useCallback((category: FoodCategory) => {
    setSelectedCategory((prev) =>
      prev === category.id ? undefined : category.id
    );
  }, []);

  // Determine which foods to show
  const foodsToDisplay = shouldSearch
    ? searchResults?.foods || []
    : popularFoods || [];

  const isLoading =
    (shouldSearch ? searchLoading : popularLoading) || categoriesLoading;
  const showEmptyState =
    !isLoading && searchQuery.length > 0 && foodsToDisplay.length === 0;

  const handleCreateFood = () => {
    router.push("/create-food");
  };

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.background.main }]}
      edges={["top"]}
    >
      <View style={styles.searchContainer}>
        <View style={styles.searchRow}>
          <View style={styles.searchBarWrapper}>
            <SearchBar
              value={searchQuery}
              onChangeText={setSearchQuery}
              placeholder="Buscar alimentos..."
              autoFocus
            />
          </View>
          <Pressable
            onPress={handleCreateFood}
            style={({ pressed }) => [
              styles.createButton,
              {
                backgroundColor: colors.brand.primary,
                opacity: pressed ? 0.7 : 1,
              },
            ]}
          >
            <Ionicons name="add" size={24} color={colors.text.inverted} />
          </Pressable>
        </View>
      </View>

      {/* Categories */}
      {categories && categories.length > 0 && (
        <View style={styles.categoriesContainer}>
          <FlatList
            horizontal
            data={categories}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <CategoryChip
                category={item}
                isSelected={selectedCategory === item.id}
                onPress={handleCategoryPress}
              />
            )}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoriesList}
          />
        </View>
      )}

      {/* Section Title */}
      <View style={styles.sectionHeader}>
        <Text
          variant="subheading"
          style={{ color: colors.text.primary, fontWeight: "600" }}
        >
          {shouldSearch ? "Resultados" : "Populares"}
        </Text>
        {searchFetching && (
          <ActivityIndicator size="small" color={colors.brand.primary} />
        )}
      </View>

      {/* Foods List */}
      {isLoading ? (
        <View style={styles.centerContainer}>
          <ActivityIndicator size="large" color={colors.brand.primary} />
        </View>
      ) : showEmptyState ? (
        <View style={styles.centerContainer}>
          <Ionicons
            name="search-outline"
            size={64}
            color={colors.text.secondary}
            style={{ opacity: 0.3, marginBottom: 16 }}
          />
          <Text
            variant="body"
            style={{
              color: colors.text.secondary,
              textAlign: "center",
              marginBottom: 24,
            }}
          >
            No se encontraron alimentos para &quot;{searchQuery}&quot;
          </Text>
          <Pressable
            onPress={handleCreateFood}
            style={({ pressed }) => [
              styles.createButtonLarge,
              {
                backgroundColor: colors.brand.primary,
                opacity: pressed ? 0.8 : 1,
              },
            ]}
          >
            <Ionicons
              name="add-circle-outline"
              size={20}
              color={colors.text.inverted}
              style={{ marginRight: 8 }}
            />
            <Text
              variant="body"
              style={{ color: colors.text.inverted, fontWeight: "600" }}
            >
              Crear alimento personalizado
            </Text>
          </Pressable>
        </View>
      ) : (
        <FlatList
          data={foodsToDisplay}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <FoodItem food={item} />
          )}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      )}
    </SafeAreaView>
  );
}
