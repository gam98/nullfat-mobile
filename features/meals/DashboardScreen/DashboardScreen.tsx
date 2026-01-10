import React, { useState } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { FAB, Text } from "@/components/ui";
import { CalendarStrip } from "@/features/meals/components/CalendarStrip/CalendarStrip";
import { CircularProgress } from "@/features/meals/components/CircularProgress/CircularProgress";
import { MacroCard } from "@/features/meals/components/MacroCard/MacroCard";
import { MealCard } from "@/features/meals/components/MealCard/MealCard";
import { MealType } from "@/features/meals/types";
import { useAppTheme } from "@/hooks/use-app-theme";
import { useMealsStore } from "@/store/meals-store";
import { spacing } from "@/theme";

const MEAL_TYPES: MealType[] = ["breakfast", "lunch", "snack", "dinner"];

export function DashboardScreen() {
  const colors = useAppTheme();
  const [selectedDate, setSelectedDate] = useState(new Date());

  const { meals, nutritionGoals, getCurrentNutrition } = useMealsStore();
  const currentNutrition = getCurrentNutrition();

  const handleAddMeal = (mealType: MealType) => {
    console.log("Add meal:", mealType);
    // TODO: Navigate to food search modal
  };

  const getMealData = (type: MealType) => {
    const meal = meals.find((m) => m.type === type);
    return {
      totalCalories:
        meal?.items.reduce((sum, item) => sum + item.calories, 0) || 0,
      foodThumbnails:
        meal?.items.map((item) => ({
          id: item.id,
          name: item.name,
          imageUrl: undefined,
        })) || [],
    };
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
        {/* Header */}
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

        {/* Calendar Strip */}
        <CalendarStrip
          selectedDate={selectedDate}
          onDateSelect={setSelectedDate}
        />

        {/* Meal Cards */}
        <View style={styles.mealsSection}>
          {MEAL_TYPES.map((type) => {
            const mealData = getMealData(type);
            return (
              <MealCard
                key={type}
                type={type}
                totalCalories={mealData.totalCalories}
                foodThumbnails={mealData.foodThumbnails}
                onAddPress={() => handleAddMeal(type)}
              />
            );
          })}
        </View>
      </ScrollView>

      {/* FAB */}
      <FAB onPress={() => handleAddMeal("breakfast")} />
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
