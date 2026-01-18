import { ActivityIndicator, ScrollView, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { FAB, Text } from "@/components/ui";
import { CircularProgress } from "@/features/meals/components/CircularProgress/CircularProgress";
import { MacroCard } from "@/features/meals/components/MacroCard/MacroCard";
import { MealCard } from "@/features/meals/components/MealCard/MealCard";
import { useAppTheme } from "@/hooks/use-app-theme";

import { useDashboardScreen } from "../hooks/use-dashboard-screen";
import { styles } from "./styles";

export function DashboardScreen() {
  const colors = useAppTheme();
  const {
    meals,
    nutritionGoals,
    currentNutrition,
    isPending,
    handleAddMeal,
    handleAddFoodToMeal,
  } = useDashboardScreen();

  // Show loading state while fetching nutritional plan
  if (isPending) {
    return (
      <SafeAreaView
        style={[
          styles.container,
          {
            backgroundColor: colors.background.main,
            justifyContent: "center",
            alignItems: "center",
          },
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
