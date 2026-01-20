import {
  ActivityIndicator,
  RefreshControl,
  ScrollView,
  TouchableOpacity,
  View,
} from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SafeAreaView } from "react-native-safe-area-context";

import { FAB, Text } from "@/components/ui";
import { CircularProgress } from "@/features/meals/components/CircularProgress/CircularProgress";
import { DeleteConfirmationModal } from "@/features/meals/components/DeleteConfirmationModal/DeleteConfirmationModal";
import { MacroCard } from "@/features/meals/components/MacroCard/MacroCard";
import { MealCard } from "@/features/meals/components/MealCard/MealCard";
import { useAppTheme } from "@/hooks/use-app-theme";

import { SummaryPeriod } from "../api/daily-log-api";
import { useDashboardScreen } from "../hooks/use-dashboard-screen";
import { styles } from "./styles";

const PERIOD_LABELS: Record<SummaryPeriod, string> = {
  [SummaryPeriod.DAILY]: "Hoy",
  [SummaryPeriod.WEEKLY]: "Semanal",
  [SummaryPeriod.MONTHLY]: "Mensual",
  [SummaryPeriod.YEARLY]: "Anual",
};

const PERIOD_RESULT_LABELS: Record<SummaryPeriod, string> = {
  [SummaryPeriod.DAILY]: "Resultado del Día",
  [SummaryPeriod.WEEKLY]: "Promedio Semanal",
  [SummaryPeriod.MONTHLY]: "Promedio Mensual",
  [SummaryPeriod.YEARLY]: "Promedio Anual",
};

export function DashboardScreen() {
  const colors = useAppTheme();
  const {
    meals,
    nutritionGoals,
    currentNutrition,
    isPending,
    isRefreshing,
    selectedPeriod,
    setSelectedPeriod,
    handleAddMeal,
    handleAddFoodToMeal,
    handleRefresh,
    // Expansion
    expandedMealId,
    handleToggleMealExpand,
    // Edit - navigates to FoodDetailScreen
    handleEditItem,
    // Delete modal
    showDeleteModal,
    selectedItem,
    isDeleting,
    handleDeleteItem,
    handleConfirmDelete,
    handleCloseDeleteModal,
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
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaView
        style={[styles.container, { backgroundColor: colors.background.main }]}
        edges={["top"]}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={isRefreshing}
              onRefresh={handleRefresh}
              tintColor={colors.brand.primary}
              colors={[colors.brand.primary]}
            />
          }
        >
          <View style={styles.header}>
            <Text variant="heading" style={{ color: colors.text.primary }}>
              Seguimiento de Calorías
            </Text>
          </View>

          <View style={styles.periodSelector}>
            {Object.values(SummaryPeriod).map((period) => {
              const isActive = selectedPeriod === period;
              return (
                <TouchableOpacity
                  key={period}
                  style={[
                    styles.periodButton,
                    isActive && styles.periodButtonActive,
                    isActive && { backgroundColor: colors.background.card },
                  ]}
                  onPress={() => setSelectedPeriod(period)}
                  activeOpacity={0.7}
                >
                  <Text
                    variant="caption"
                    style={{
                      color: isActive
                        ? colors.text.primary
                        : colors.text.secondary,
                      fontWeight: isActive ? "600" : "400",
                    }}
                  >
                    {PERIOD_LABELS[period]}
                  </Text>
                </TouchableOpacity>
              );
            })}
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
              label={PERIOD_RESULT_LABELS[selectedPeriod]}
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

          {/* Meal Cards - Expandable with swipeable items */}
          <View style={styles.mealsSection}>
            {meals.map((meal) => (
              <MealCard
                key={meal.id}
                type={meal.type}
                totalCalories={meal.totalCalories}
                items={meal.items}
                isExpanded={expandedMealId === meal.id}
                onToggleExpand={() => handleToggleMealExpand(meal.id)}
                onAddPress={() => handleAddFoodToMeal(meal.type)}
                onEditItem={handleEditItem}
                onDeleteItem={handleDeleteItem}
              />
            ))}
          </View>
        </ScrollView>

        <FAB onPress={handleAddMeal} />

        {/* Delete Confirmation Modal */}
        <DeleteConfirmationModal
          visible={showDeleteModal}
          foodName={selectedItem?.name ?? ""}
          onClose={handleCloseDeleteModal}
          onConfirm={handleConfirmDelete}
          isLoading={isDeleting}
        />
      </SafeAreaView>
    </GestureHandlerRootView>
  );
}
