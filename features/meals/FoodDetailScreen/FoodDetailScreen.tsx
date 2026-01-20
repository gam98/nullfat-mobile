import { Ionicons } from "@expo/vector-icons";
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

import { useFoodDetailScreen } from "../hooks/use-food-detail-screen";
import { styles } from "./styles";

export function FoodDetailScreen() {
  const colors = useAppTheme();
  const {
    food,
    quantity,
    selectedMeal,
    showCustomInput,
    customMeal,
    adjustedNutrients,
    mealOptions,
    isLoading,
    handleQuantityChange,
    handleMealSelect,
    handleCustomMealPress,
    handleAddFood,
    handleBack,
    setCustomMeal,
  } = useFoodDetailScreen();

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
                    style={[
                      styles.nutrientValue,
                      { color: colors.text.primary },
                    ]}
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
                    style={[
                      styles.nutrientValue,
                      { color: colors.text.primary },
                    ]}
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
                    style={[
                      styles.nutrientValue,
                      { color: colors.text.primary },
                    ]}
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
                {mealOptions.map((meal) => (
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
              <Button
                title={isLoading ? "Agregando..." : "Agregar"}
                onPress={handleAddFood}
                disabled={isLoading}
              />
              <Button
                title="Cancelar"
                variant="ghost"
                onPress={handleBack}
                style={{ marginTop: 12 }}
              />
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
