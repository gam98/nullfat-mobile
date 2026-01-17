import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useCallback, useMemo, useState } from "react";
import {
    KeyboardAvoidingView,
    Platform,
    Pressable,
    ScrollView,
    TextInput,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { Button, Text } from "@/components/ui";
import { useAppTheme } from "@/hooks/use-app-theme";
import { useToast } from "@/hooks/use-toast";
import { useMealsStore } from "@/store/meals-store";

import { useSearchFoods } from "../hooks/use-search-foods";
import type { Food } from "../types";
import { styles } from "./styles";

const MEAL_OPTIONS = ["Desayuno", "Almuerzo", "Cena", "Snack"];

interface AdjustedNutrients {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
}

const calculateAdjustedNutrients = (
  food: Food,
  quantity: number
): AdjustedNutrients => {
  const baseSize = parseFloat(food.servingSize);
  if (baseSize === 0 || isNaN(baseSize)) {
    return {
      calories: food.calories,
      protein: food.protein,
      carbs: food.carbs,
      fat: food.fat,
    };
  }
  const ratio = quantity / baseSize;

  return {
    calories: Math.round(food.calories * ratio),
    protein: Math.round(food.protein * ratio * 10) / 10,
    carbs: Math.round(food.carbs * ratio * 10) / 10,
    fat: Math.round(food.fat * ratio * 10) / 10,
  };
};

export function FoodDetailScreen() {
  const colors = useAppTheme();
  const router = useRouter();
  const toast = useToast();
  const { foodId } = useLocalSearchParams<{ foodId: string }>();

  const { addMealItem } = useMealsStore();

  // Fetch the food data
  const { data: searchResult } = useSearchFoods(
    { query: undefined, limit: 100 },
    true
  );

  const food = useMemo(() => {
    return searchResult?.foods.find((f) => f.id === foodId);
  }, [searchResult, foodId]);

  // Local state
  const [quantity, setQuantity] = useState(food?.servingSize || "100");
  const [selectedMeal, setSelectedMeal] = useState<string>("Almuerzo");
  const [customMeal, setCustomMeal] = useState("");
  const [showCustomInput, setShowCustomInput] = useState(false);

  // Calculate adjusted nutrients
  const adjustedNutrients = useMemo(() => {
    if (!food) return { calories: 0, protein: 0, carbs: 0, fat: 0 };
    const qty = parseFloat(quantity) || 0;
    return calculateAdjustedNutrients(food, qty);
  }, [food, quantity]);

  const handleQuantityChange = useCallback((text: string) => {
    // Only allow numbers and decimal point
    const sanitized = text.replace(/[^0-9.]/g, "");
    setQuantity(sanitized);
  }, []);

  const handleMealSelect = useCallback((meal: string) => {
    setSelectedMeal(meal);
    setShowCustomInput(false);
    setCustomMeal("");
  }, []);

  const handleCustomMealPress = useCallback(() => {
    setShowCustomInput(true);
    setSelectedMeal("");
  }, []);

  const handleAddFood = useCallback(() => {
    if (!food) return;

    const mealName = showCustomInput && customMeal ? customMeal : selectedMeal;
    if (!mealName) {
      toast.error("Selecciona una comida");
      return;
    }

    const qty = parseFloat(quantity) || 0;
    if (qty <= 0) {
      toast.error("Ingresa una cantidad válida");
      return;
    }

    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);

    addMealItem(mealName, {
      id: `${food.id}-${Date.now()}`,
      name: food.name,
      calories: adjustedNutrients.calories,
      protein: adjustedNutrients.protein,
      carbs: adjustedNutrients.carbs,
      fat: adjustedNutrients.fat,
      servingSize: `${quantity} ${food.servingUnit}`,
    });

    toast.success(`${food.name} agregado a ${mealName}`);
    router.dismissAll();
  }, [
    food,
    quantity,
    selectedMeal,
    customMeal,
    showCustomInput,
    adjustedNutrients,
    addMealItem,
    toast,
    router,
  ]);

  if (!food) {
    return (
      <SafeAreaView
        style={[styles.container, { backgroundColor: colors.background.main }]}
        edges={["bottom"]}
      >
        <View
          style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
        >
          <Text variant="body" style={{ color: colors.text.secondary }}>
            Cargando alimento...
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.background.main }]}
      edges={["bottom"]}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.keyboardView}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.content}>
            {/* Header */}
            <View style={styles.header}>
              <Ionicons
                name="nutrition-outline"
                size={48}
                color={colors.brand.primary}
              />
              <Text
                variant="heading"
                style={{
                  color: colors.text.primary,
                  marginTop: 12,
                  textAlign: "center",
                }}
              >
                {food.name}
              </Text>
              {food.brand && (
                <Text
                  variant="body"
                  style={{ color: colors.text.secondary, marginTop: 4 }}
                >
                  {food.brand}
                </Text>
              )}
            </View>

            {/* Quantity Section */}
            <View style={styles.quantitySection}>
              <Text
                variant="subheading"
                style={{ color: colors.text.primary, fontWeight: "600" }}
              >
                Cantidad
              </Text>
              <View style={styles.quantityRow}>
                <View style={styles.quantityInputContainer}>
                  <TextInput
                    style={[
                      styles.quantityInput,
                      {
                        backgroundColor: colors.background.card,
                        borderColor: colors.border,
                        color: colors.text.primary,
                      },
                    ]}
                    value={quantity}
                    onChangeText={handleQuantityChange}
                    keyboardType="numeric"
                    placeholder="100"
                    placeholderTextColor={colors.text.secondary}
                  />
                </View>
                <Text
                  style={[styles.unitText, { color: colors.text.secondary }]}
                >
                  {food.servingUnit}
                </Text>
              </View>
              <Text
                variant="caption"
                style={[styles.baseText, { color: colors.text.secondary }]}
              >
                Base: {food.servingSize} {food.servingUnit}
              </Text>
            </View>

            {/* Nutrients Section */}
            <View style={styles.nutrientsSection}>
              <Text
                variant="subheading"
                style={{ color: colors.text.primary, fontWeight: "600" }}
              >
                Información Nutricional
              </Text>
              <View style={styles.nutrientsGrid}>
                {/* Calories */}
                <View
                  style={[
                    styles.nutrientCard,
                    { backgroundColor: colors.background.card },
                  ]}
                >
                  <Text
                    style={[
                      styles.nutrientValue,
                      { color: colors.brand.primary },
                    ]}
                  >
                    {adjustedNutrients.calories}
                  </Text>
                  <Text
                    variant="caption"
                    style={{ color: colors.text.secondary }}
                  >
                    Calorías
                  </Text>
                </View>

                {/* Protein */}
                <View
                  style={[
                    styles.nutrientCard,
                    { backgroundColor: colors.background.card },
                  ]}
                >
                  <Text
                    style={[styles.nutrientValue, { color: colors.text.primary }]}
                  >
                    {adjustedNutrients.protein}g
                  </Text>
                  <Text
                    variant="caption"
                    style={{ color: colors.text.secondary }}
                  >
                    Proteína
                  </Text>
                </View>

                {/* Carbs */}
                <View
                  style={[
                    styles.nutrientCard,
                    { backgroundColor: colors.background.card },
                  ]}
                >
                  <Text
                    style={[styles.nutrientValue, { color: colors.text.primary }]}
                  >
                    {adjustedNutrients.carbs}g
                  </Text>
                  <Text
                    variant="caption"
                    style={{ color: colors.text.secondary }}
                  >
                    Carbohidratos
                  </Text>
                </View>

                {/* Fat */}
                <View
                  style={[
                    styles.nutrientCard,
                    { backgroundColor: colors.background.card },
                  ]}
                >
                  <Text
                    style={[styles.nutrientValue, { color: colors.text.primary }]}
                  >
                    {adjustedNutrients.fat}g
                  </Text>
                  <Text
                    variant="caption"
                    style={{ color: colors.text.secondary }}
                  >
                    Grasas
                  </Text>
                </View>
              </View>
            </View>

            {/* Meal Selection */}
            <View style={styles.mealSection}>
              <Text
                variant="subheading"
                style={{ color: colors.text.primary, fontWeight: "600" }}
              >
                Agregar a comida
              </Text>
              <View style={styles.mealOptions}>
                {MEAL_OPTIONS.map((meal) => (
                  <Pressable
                    key={meal}
                    onPress={() => handleMealSelect(meal)}
                    style={[
                      styles.mealChip,
                      {
                        backgroundColor:
                          selectedMeal === meal
                            ? colors.brand.primary
                            : colors.background.card,
                        borderColor:
                          selectedMeal === meal
                            ? colors.brand.primary
                            : colors.border,
                      },
                    ]}
                  >
                    <Text
                      variant="body"
                      style={{
                        color:
                          selectedMeal === meal
                            ? colors.text.inverted
                            : colors.text.primary,
                        fontWeight: "500",
                      }}
                    >
                      {meal}
                    </Text>
                  </Pressable>
                ))}

                {/* Custom meal option */}
                <Pressable
                  onPress={handleCustomMealPress}
                  style={[
                    styles.mealChip,
                    {
                      backgroundColor: showCustomInput
                        ? colors.brand.primary
                        : colors.background.card,
                      borderColor: showCustomInput
                        ? colors.brand.primary
                        : colors.border,
                    },
                  ]}
                >
                  <Text
                    variant="body"
                    style={{
                      color: showCustomInput
                        ? colors.text.inverted
                        : colors.text.primary,
                      fontWeight: "500",
                    }}
                  >
                    Otro...
                  </Text>
                </Pressable>
              </View>

              {showCustomInput && (
                <TextInput
                  style={[
                    styles.customMealInput,
                    {
                      backgroundColor: colors.background.card,
                      borderColor: colors.border,
                      color: colors.text.primary,
                    },
                  ]}
                  value={customMeal}
                  onChangeText={setCustomMeal}
                  placeholder="Nombre de la comida"
                  placeholderTextColor={colors.text.secondary}
                  autoFocus
                />
              )}
            </View>

            {/* Buttons */}
            <View style={styles.buttonContainer}>
              <Button title="Agregar" onPress={handleAddFood} />
              <Button
                title="Cancelar"
                variant="ghost"
                onPress={() => router.back()}
                style={{ marginTop: 12 }}
              />
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
