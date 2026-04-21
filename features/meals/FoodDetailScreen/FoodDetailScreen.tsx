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

import { Button, FormInput, Text } from "@/components/ui";
import { useAppTheme } from "@/hooks/use-app-theme";

import { useFoodDetailScreen } from "../hooks/use-food-detail-screen";
import { styles } from "./styles";

export function FoodDetailScreen() {
  const colors = useAppTheme();
  const {
    control,
    errors,
    food,
    detailState,
    adjustedNutrients,
    mealOptions,
    watchedMealType,
    showCustomInput,
    isCustomMealType,
    isLoading,
    isEditMode,
    canSubmit,
    handleMealChipPress,
    handleCustomMealPress,
    handleCustomMealChange,
    onSubmit,
    handleBack,
    retryLoad,
  } = useFoodDetailScreen();

  if (detailState === "loading") {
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

  if (detailState === "error") {
    return (
      <SafeAreaView
        style={[styles.container, { backgroundColor: colors.background.main }]}
        edges={["bottom"]}
      >
        <View style={{ flex: 1, justifyContent: "center", padding: 24 }}>
          <Text
            variant="subheading"
            style={{ color: colors.text.primary, textAlign: "center" }}
          >
            No pudimos cargar el alimento
          </Text>
          <Text
            variant="body"
            style={{ color: colors.text.secondary, textAlign: "center", marginTop: 8 }}
          >
            Revisá tu conexión e intentá de nuevo.
          </Text>
          <Button title="Reintentar" onPress={retryLoad} style={{ marginTop: 24 }} />
          <Button
            title="Volver"
            variant="ghost"
            onPress={handleBack}
            style={{ marginTop: 12 }}
          />
        </View>
      </SafeAreaView>
    );
  }

  if (detailState === "not-found") {
    return (
      <SafeAreaView
        style={[styles.container, { backgroundColor: colors.background.main }]}
        edges={["bottom"]}
      >
        <View style={{ flex: 1, justifyContent: "center", padding: 24 }}>
          <Text
            variant="subheading"
            style={{ color: colors.text.primary, textAlign: "center" }}
          >
            Alimento no encontrado
          </Text>
          <Text
            variant="body"
            style={{ color: colors.text.secondary, textAlign: "center", marginTop: 8 }}
          >
            Puede que ya no exista o que el enlace sea inválido.
          </Text>
          <Button
            title="Volver"
            variant="ghost"
            onPress={handleBack}
            style={{ marginTop: 24 }}
          />
        </View>
      </SafeAreaView>
    );
  }

  if (!food) {
    return null;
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
                name="fast-food-outline"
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
              <View style={styles.quantityRow}>
                <View style={styles.quantityInputContainer}>
                  <FormInput
                    control={control}
                    name="quantity"
                    label="Cantidad"
                    placeholder="100"
                    error={errors.quantity}
                    keyboardType="numeric"
                    hint={`Base: ${food.servingSize} ${food.servingUnit}`}
                  />
                </View>
                <Text
                  style={[styles.unitText, { color: colors.text.secondary }]}
                >
                  {food.servingUnit}
                </Text>
              </View>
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
                {isEditMode ? "Cambiar comida" : "Agregar a comida"}
              </Text>
              <View style={styles.mealOptions}>
                {mealOptions.map((meal) => {
                  const isSelected =
                    !showCustomInput && watchedMealType === meal;
                  return (
                    <Pressable
                      key={meal}
                      onPress={() => handleMealChipPress(meal)}
                      style={[
                        styles.mealChip,
                        {
                          backgroundColor: isSelected
                            ? colors.brand.primary
                            : colors.background.card,
                          borderColor: isSelected
                            ? colors.brand.primary
                            : colors.border,
                        },
                      ]}
                    >
                      <Text
                        variant="body"
                        style={{
                          color: isSelected
                            ? colors.text.inverted
                            : colors.text.primary,
                          fontWeight: "500",
                        }}
                      >
                        {meal}
                      </Text>
                    </Pressable>
                  );
                })}
                <Pressable
                  onPress={handleCustomMealPress}
                  style={[
                    styles.mealChip,
                    {
                      backgroundColor:
                        showCustomInput || isCustomMealType
                          ? colors.brand.primary
                          : colors.background.card,
                      borderColor:
                        showCustomInput || isCustomMealType
                          ? colors.brand.primary
                          : colors.border,
                    },
                  ]}
                >
                  <Text
                    variant="body"
                    style={{
                      color:
                        showCustomInput || isCustomMealType
                          ? colors.text.inverted
                          : colors.text.primary,
                      fontWeight: "500",
                    }}
                  >
                    Otro...
                  </Text>
                </Pressable>
              </View>

              {(showCustomInput || isCustomMealType) && (
                <TextInput
                  style={[
                    styles.customMealInput,
                    {
                      backgroundColor: colors.background.card,
                      borderColor: errors.mealType
                        ? colors.status.error
                        : colors.border,
                      color: colors.text.primary,
                    },
                  ]}
                  value={
                    mealOptions.includes(watchedMealType || "")
                      ? ""
                      : watchedMealType
                  }
                  onChangeText={handleCustomMealChange}
                  placeholder="Nombre de la comida"
                  placeholderTextColor={colors.text.secondary}
                />
              )}

              {errors.mealType && (
                <Text
                  variant="caption"
                  style={{ color: colors.status.error, marginTop: 4 }}
                >
                  {errors.mealType.message}
                </Text>
              )}
            </View>

            {/* Buttons */}
            <View style={styles.buttonContainer}>
              <Button
                title={
                  isEditMode
                    ? isLoading
                      ? "Guardando..."
                      : "Guardar"
                    : isLoading
                      ? "Agregando..."
                      : "Agregar"
                }
                onPress={onSubmit}
                loading={isLoading}
                disabled={isLoading || !canSubmit}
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
