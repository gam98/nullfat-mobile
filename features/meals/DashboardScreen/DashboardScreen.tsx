import { Ionicons } from "@expo/vector-icons";
import {
    ActivityIndicator,
    RefreshControl,
    ScrollView,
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

import { useDashboardScreen } from "../hooks/use-dashboard-screen";
import { styles } from "./styles";

export function DashboardScreen() {
  const colors = useAppTheme();
  const {
    // Header
    greeting,
    formattedDate,
    // Data
    meals,
    nutritionGoals,
    currentNutrition,
    isPending,
    isRefreshing,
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
          {/* Header with greeting */}
          <View style={styles.header}>
            <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
              <Ionicons 
                name="sunny-outline" 
                size={28} 
                color={colors.brand.secondary} 
              />
              <Text 
                variant="heading" 
                style={[styles.greetingText, { color: colors.text.primary }]}
              >
                {greeting}
              </Text>
            </View>
            <Text variant="body" style={{ color: colors.text.secondary }}>
              {formattedDate}
            </Text>
          </View>

          {/* TODAY Section - Progress Card */}
          <View style={styles.section}>
            <Text
              variant="caption"
              style={[styles.sectionTitle, { color: colors.text.secondary }]}
            >
              HOY
            </Text>
            <View
              style={[
                styles.progressCard,
                { 
                  backgroundColor: colors.background.card,
                  borderColor: colors.border,
                },
              ]}
            >
              <CircularProgress
                current={currentNutrition.calories}
                goal={nutritionGoals.calories}
                label="Resultado del Día"
              />
            </View>
          </View>

          {/* NUTRITION Section - Macro Card */}
          <View style={styles.section}>
            <Text
              variant="caption"
              style={[styles.sectionTitle, { color: colors.text.secondary }]}
            >
              NUTRICIÓN
            </Text>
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
              showHeader={false}
            />
          </View>

          {/* MEALS Section */}
          <View style={styles.section}>
            <Text
              variant="caption"
              style={[styles.sectionTitle, { color: colors.text.secondary }]}
            >
              TUS COMIDAS
            </Text>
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
