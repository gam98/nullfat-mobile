import React from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { FAB, Text } from "@/components/ui";
import { MealSection } from "@/features/meals/components/MealSection/MealSection";
import { NutritionProgress } from "@/features/meals/components/NutritionProgress/NutritionProgress";
import { MealType } from "@/features/meals/types";
import { useAppTheme } from "@/hooks/use-app-theme";
import { useMealsStore } from "@/store/meals-store";
import { spacing } from "@/theme";

const MEAL_TYPES: MealType[] = ["breakfast", "lunch", "snack", "dinner"];

export function DashboardScreen() {
  const colors = useAppTheme();

  const { currentCalories, currentProtein, nutritionGoals, getMealByType } =
    useMealsStore();

  const handleAddMeal = (mealType?: MealType) => {
    // TODO: Navigate to add meal screen
    console.log("Add meal:", mealType || "general");
  };

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.background.main }]}
      edges={["top"]}
    >
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text variant="heading" style={{ color: colors.text.primary }}>
            Mi Día
          </Text>
          <Text variant="caption" style={{ color: colors.text.secondary }}>
            {new Date().toLocaleDateString("es-ES", {
              weekday: "long",
              day: "numeric",
              month: "long",
            })}
          </Text>
        </View>

        {/* Nutrition Progress */}
        <View style={styles.nutritionSection}>
          <NutritionProgress
            label="Calorías"
            current={currentCalories}
            goal={nutritionGoals.calories}
            unit="kcal"
            color={colors.brand.primary}
          />
          <NutritionProgress
            label="Proteínas"
            current={currentProtein}
            goal={nutritionGoals.protein}
            unit="g"
            color={colors.status.success}
          />
        </View>

        {/* Meals Sections */}
        <View style={styles.mealsSection}>
          <Text
            variant="subheading"
            style={[styles.sectionTitle, { color: colors.text.primary }]}
          >
            Comidas
          </Text>

          {MEAL_TYPES.map((mealType) => {
            const meal = getMealByType(mealType);
            return (
              <MealSection
                key={mealType}
                type={mealType}
                isEmpty={!meal || meal.items.length === 0}
                totalCalories={meal?.totalCalories}
                totalProtein={meal?.totalProtein}
                onAddPress={() => handleAddMeal(mealType)}
              />
            );
          })}
        </View>

        {/* Bottom spacing for FAB */}
        <View style={{ height: 80 }} />
      </ScrollView>

      {/* Floating Action Button */}
      <FAB onPress={() => handleAddMeal()} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: spacing.lg,
  },
  header: {
    marginBottom: spacing.xl,
  },
  nutritionSection: {
    marginBottom: spacing.xl,
  },
  mealsSection: {
    flex: 1,
  },
  sectionTitle: {
    marginBottom: spacing.md,
  },
});
