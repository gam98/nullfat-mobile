import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "expo-router";
import { useState } from "react";
import { useForm } from "react-hook-form";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { Button, FormInput, Text } from "@/components/ui";
import { useAppTheme } from "@/hooks/use-app-theme";
import { useToast } from "@/hooks/use-toast";
import { spacing } from "@/theme";

import { useCreateFood } from "../hooks/use-create-food";
import { createFoodSchema, type CreateFoodFormData } from "../schemas";
import type { Food } from "../types";

const UNIT_OPTIONS = ["g", "ml", "unidad", "taza", "porción", "cucharada"];

export function CreateFoodScreen() {
  const colors = useAppTheme();
  const router = useRouter();
  const toast = useToast();
  const [selectedUnit, setSelectedUnit] = useState("g");

  const createFoodMutation = useCreateFood();

  const {
    control,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<CreateFoodFormData>({
    resolver: zodResolver(createFoodSchema),
    mode: "onChange",
    defaultValues: {
      name: "",
      brand: "",
      calories: "",
      protein: "",
      carbs: "",
      fat: "",
      servingSize: "100",
      servingUnit: "g",
      category: undefined,
    },
  });

  const onSubmit = async (data: CreateFoodFormData) => {
    try {
      const foodData: Omit<Food, "id"> = {
        name: data.name,
        brand: data.brand,
        calories: Number(data.calories),
        protein: Number(data.protein),
        carbs: Number(data.carbs),
        fat: Number(data.fat),
        servingSize: data.servingSize,
        servingUnit: selectedUnit,
        category: data.category,
      };
      await createFoodMutation.mutateAsync(foodData);
      toast.success("Alimento creado exitosamente");
      router.back();
    } catch {
      toast.error("Error al crear el alimento");
    }
  };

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
                  {UNIT_OPTIONS.map((unit) => (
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
                onPress={handleSubmit(onSubmit)}
                loading={createFoodMutation.isPending}
                disabled={!isValid || createFoodMutation.isPending}
              />

              <Button
                title="Cancelar"
                variant="ghost"
                onPress={() => router.back()}
                style={{ marginTop: spacing.sm }}
              />
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  content: {
    padding: spacing.lg,
  },
  sectionHeader: {
    marginTop: spacing.md,
    marginBottom: spacing.sm,
  },
  row: {
    flexDirection: "row",
    gap: spacing.md,
  },
  halfWidth: {
    flex: 1,
  },
  unitScroll: {
    flexGrow: 0,
  },
  unitChip: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: 20,
    borderWidth: 1,
    marginRight: spacing.xs,
  },
  macrosRow: {
    flexDirection: "row",
    gap: spacing.sm,
    marginTop: spacing.sm,
  },
  macroInput: {
    flex: 1,
  },
  buttonContainer: {
    marginTop: spacing.xl,
  },
});
