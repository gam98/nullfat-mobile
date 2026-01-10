import { ScrollView, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { FAB, Text } from "@/components/ui";
import { CircularProgress } from "@/features/meals/components/CircularProgress/CircularProgress";
import { MacroCard } from "@/features/meals/components/MacroCard/MacroCard";
import { MealCard } from "@/features/meals/components/MealCard/MealCard";
import { useAppTheme } from "@/hooks/use-app-theme";
import { useMealsStore } from "@/store/meals-store";
import { spacing } from "@/theme";

export function DashboardScreen() {
  const colors = useAppTheme();

  const { meals, nutritionGoals, getCurrentNutrition } = useMealsStore();
  const currentNutrition = getCurrentNutrition();

  const handleAddMeal = () => {
    console.log("Add new meal");
    // TODO: Navigate to meal creation modal or add default meal
  };

  const handleAddFoodToMeal = (mealId: string) => {
    console.log("Add food to meal:", mealId);
    // TODO: Navigate to food search modal for specific meal
  };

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

        {/* Period Selector - simplified for now */}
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

        {/* Circular Progress Card */}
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

      {/* FAB */}
      <FAB onPress={handleAddMeal} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: spacing.lg,
    paddingBottom: 100,
  },
  header: {
    marginBottom: spacing.lg,
  },
  periodSelector: {
    flexDirection: "row",
    marginBottom: spacing.lg,
    gap: spacing.sm,
  },
  periodButton: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: 20,
  },
  periodButtonActive: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  progressCard: {
    alignItems: "center",
    justifyContent: "center",
    padding: spacing.xl,
    borderRadius: 24,
    marginBottom: spacing.lg,
  },
  mealsSection: {
    marginTop: spacing.md,
  },
});
