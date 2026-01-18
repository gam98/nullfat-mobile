import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { Button, FormInput, Text } from "@/components/ui";
import { useAppTheme } from "@/hooks/use-app-theme";
import { spacing } from "@/theme";

import { useCreateFoodScreen } from "../hooks/use-create-food-screen";
import { styles } from "./styles";

export function CreateFoodScreen() {
  const colors = useAppTheme();
  const {
    control,
    errors,
    isValid,
    selectedUnit,
    isPending,
    unitOptions,
    setSelectedUnit,
    onSubmit,
    handleBack,
  } = useCreateFoodScreen();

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
            <Text
              variant="heading"
              style={{ color: colors.text.primary, marginBottom: spacing.md }}
            >
              Crear Alimento
            </Text>

            <Text
              variant="body"
              style={{
                color: colors.text.secondary,
                marginBottom: spacing.lg,
              }}
            >
              Completa la información nutricional de tu alimento personalizado
            </Text>

            {/* Name */}
            <FormInput
              control={control}
              name="name"
              label="Nombre del alimento *"
              placeholder="Ej: Avena con plátano"
              error={errors.name}
              autoCapitalize="sentences"
            />

            {/* Brand (optional) */}
            <FormInput
              control={control}
              name="brand"
              label="Marca (opcional)"
              placeholder="Ej: Quaker"
              error={errors.brand}
              autoCapitalize="words"
            />

            {/* Serving Size Section */}
            <View style={styles.sectionHeader}>
              <Text
                variant="subheading"
                style={{ color: colors.text.primary, marginTop: spacing.md }}
              >
                Tamaño de Porción
              </Text>
            </View>

            <View style={styles.row}>
              <View style={styles.halfWidth}>
                <FormInput
                  control={control}
                  name="servingSize"
                  label="Cantidad *"
                  placeholder="100"
                  error={errors.servingSize}
                  keyboardType="numeric"
                />
              </View>

              <View style={styles.halfWidth}>
                <Text
                  variant="label"
                  style={{
                    color: colors.text.secondary,
                    marginBottom: spacing.xs,
                  }}
                >
                  Unidad *
                </Text>
                <ScrollView
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  style={styles.unitScroll}
                >
                  {unitOptions.map((unit) => (
                    <Pressable
                      key={unit}
                      onPress={() => setSelectedUnit(unit)}
                      style={[
                        styles.unitChip,
                        {
                          backgroundColor:
                            selectedUnit === unit
                              ? colors.brand.primary
                              : colors.background.card,
                          borderColor:
                            selectedUnit === unit
                              ? colors.brand.primary
                              : colors.border,
                        },
                      ]}
                    >
                      <Text
                        variant="caption"
                        style={{
                          color:
                            selectedUnit === unit
                              ? colors.text.inverted
                              : colors.text.primary,
                          fontWeight: "600",
                        }}
                      >
                        {unit}
                      </Text>
                    </Pressable>
                  ))}
                </ScrollView>
              </View>
            </View>

            {/* Macros Section */}
            <View style={styles.sectionHeader}>
              <Text
                variant="subheading"
                style={{ color: colors.text.primary, marginTop: spacing.md }}
              >
                Información Nutricional
              </Text>
              <Text
                variant="caption"
                style={{ color: colors.text.secondary, marginTop: spacing.xs }}
              >
                Por porción especificada arriba
              </Text>
            </View>

            {/* Calories */}
            <FormInput
              control={control}
              name="calories"
              label="Calorías *"
              placeholder="0"
              error={errors.calories}
              keyboardType="numeric"
            />

            {/* Macros Row */}
            <View style={styles.macrosRow}>
              <View style={styles.macroInput}>
                <FormInput
                  control={control}
                  name="protein"
                  label="Proteína (g) *"
                  placeholder="0"
                  error={errors.protein}
                  keyboardType="numeric"
                />
              </View>

              <View style={styles.macroInput}>
                <FormInput
                  control={control}
                  name="carbs"
                  label="Carbos (g) *"
                  placeholder="0"
                  error={errors.carbs}
                  keyboardType="numeric"
                />
              </View>

              <View style={styles.macroInput}>
                <FormInput
                  control={control}
                  name="fat"
                  label="Grasas (g) *"
                  placeholder="0"
                  error={errors.fat}
                  keyboardType="numeric"
                />
              </View>
            </View>

            <View style={styles.buttonContainer}>
              <Button
                title="Crear Alimento"
                onPress={onSubmit}
                loading={isPending}
                disabled={!isValid || isPending}
              />

              <Button
                title="Cancelar"
                variant="ghost"
                onPress={handleBack}
                style={{ marginTop: spacing.sm }}
              />
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
