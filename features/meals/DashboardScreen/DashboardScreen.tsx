import { useFocusEffect, useRouter } from "expo-router";
import { useCallback, useEffect } from "react";
import { ActivityIndicator, ScrollView, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { FAB, Text } from "@/components/ui";
import { CircularProgress } from "@/features/meals/components/CircularProgress/CircularProgress";
import { MacroCard } from "@/features/meals/components/MacroCard/MacroCard";
import { MealCard } from "@/features/meals/components/MealCard/MealCard";
import { useAppTheme } from "@/hooks/use-app-theme";
import { useMealsStore } from "@/store/meals-store";

import { useActiveNutritionalPlan } from "../hooks/use-active-nutritional-plan";
import { styles } from "./styles";

export function DashboardScreen() {
  const colors = useAppTheme();
  const router = useRouter();

  const { meals, nutritionGoals, getCurrentNutrition, setNutritionGoals } =
    useMealsStore();
  const currentNutrition = getCurrentNutrition();

  const { data: activeNutritionalPlan, isPending, refetch } = useActiveNutritionalPlan();

  // Sync nutritional plan data with the store when it loads
  useEffect(() => {
    if (activeNutritionalPlan) {
      setNutritionGoals({
        calories: activeNutritionalPlan.calories,
        protein: activeNutritionalPlan.protein,
        carbs: activeNutritionalPlan.carbs,
        fat: activeNutritionalPlan.fats,
      });
    }
  }, [activeNutritionalPlan, setNutritionGoals]);

  // Refetch nutritional plan when screen gains focus (e.g., navigating back)
  useFocusEffect(
    useCallback(() => {
      refetch();
    }, [refetch])
  );

  const handleAddMeal = () => {
    router.push("/add-food");
  };

  const handleAddFoodToMeal = (mealId: string) => {
    // Navigate to food search with specific meal ID
    router.push(`/add-food?mealId=${mealId}`);
  };

  // Show loading state while fetching nutritional plan
  if (isPending) {
    return (
      <SafeAreaView
        style={[
          styles.container,
          { backgroundColor: colors.background.main, justifyContent: "center", alignItems: "center" },
        ]}
        edges={["top"]}
      >
        <ActivityIndicator size="large" color={colors.brand.primary} />
        <Text
          variant="body"
          style={{ color: colors.text.secondary, marginTop: 16 }}
        >
          Cargando datos...
        </Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.background.main }]}
      edges={["top"]}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text variant="heading" style={{ color: colors.text.primary }}>
            Track Your Calories
          </Text>
        </View>

        <View style={styles.periodSelector}>
          <View
            style={[
              styles.periodButton,
              styles.periodButtonActive,
              { backgroundColor: colors.background.card },
            ]}
          >
            <Text variant="caption" style={{ color: colors.text.primary }}>
              Today
            </Text>
          </View>
          <View style={styles.periodButton}>
            <Text variant="caption" style={{ color: colors.text.secondary }}>
              Weekly
            </Text>
          </View>
          <View style={styles.periodButton}>
            <Text variant="caption" style={{ color: colors.text.secondary }}>
              Monthly
            </Text>
          </View>
          <View style={styles.periodButton}>
            <Text variant="caption" style={{ color: colors.text.secondary }}>
              Yearly
            </Text>
          </View>
        </View>

        <View
          style={[
            styles.progressCard,
            { backgroundColor: colors.background.card },
          ]}
        >
          <CircularProgress
            current={currentNutrition.calories}
            goal={nutritionGoals.calories}
            label="Daily Result"
          />
        </View>

        {/* Macro Nutrients Card */}
        <MacroCard
          protein={{
            current: currentNutrition.protein,
            goal: nutritionGoals.protein,
          }}
          carbs={{
            current: currentNutrition.carbs,
            goal: nutritionGoals.carbs,
          }}
          fats={{
            current: currentNutrition.fat,
            goal: nutritionGoals.fat,
          }}
        />

        {/* Meal Cards */}
        <View style={styles.mealsSection}>
          {meals.map((meal) => (
            <MealCard
              key={meal.id}
              type={meal.type}
              totalCalories={meal.totalCalories}
              foodThumbnails={meal.items.map((item) => ({
                id: item.id,
                name: item.name,
                imageUrl: undefined,
              }))}
              onAddPress={() => handleAddFoodToMeal(meal.id)}
            />
          ))}
        </View>
      </ScrollView>

      <FAB onPress={handleAddMeal} />
    </SafeAreaView>
  );
}
