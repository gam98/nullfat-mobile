import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import React, { useEffect, useMemo, useState } from "react";
import {
    KeyboardAvoidingView,
    Modal,
    Platform,
    Pressable,
    TextInput,
    View,
} from "react-native";

import { Text } from "@/components/ui";
import { useAppTheme } from "@/hooks/use-app-theme";

import type { DailyLogEntry } from "../../api/daily-log-api";
import { styles } from "./styles";

const MEAL_TYPE_OPTIONS = [
  "Desayuno",
  "Almuerzo",
  "Cena",
  "Snack",
  "Pre-entreno",
  "Post-entreno",
];

export interface EditEntryModalProps {
  visible: boolean;
  entry: DailyLogEntry | null;
  onClose: () => void;
  onSave: (id: string, quantity: number, mealType?: string) => void;
  isLoading?: boolean;
}

export function EditEntryModal({
  visible,
  entry,
  onClose,
  onSave,
  isLoading = false,
}: EditEntryModalProps) {
  const colors = useAppTheme();
  const [quantity, setQuantity] = useState("");
  const [selectedMealType, setSelectedMealType] = useState<string | undefined>(
    undefined,
  );

  // Reset form when entry changes
  useEffect(() => {
    if (entry) {
      setQuantity(String(entry.quantity));
      setSelectedMealType(entry.mealType);
    }
  }, [entry]);

  // Calculate nutrition based on quantity
  const nutritionPreview = useMemo(() => {
    if (!entry || !quantity) return null;

    const quantityNum = parseFloat(quantity) || 0;
    const baseQuantity = entry.quantity;
    const ratio = quantityNum / baseQuantity;

    return {
      calories: Math.round(entry.calories * ratio),
      protein: Math.round(entry.protein * ratio * 10) / 10,
      carbs: Math.round(entry.carbs * ratio * 10) / 10,
      fat: Math.round(entry.fat * ratio * 10) / 10,
    };
  }, [entry, quantity]);

  const handleSave = () => {
    if (!entry || !quantity) return;

    const quantityNum = parseFloat(quantity);
    if (isNaN(quantityNum) || quantityNum <= 0) return;

    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    onSave(entry.id, quantityNum, selectedMealType);
  };

  const handleClose = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onClose();
  };

  const toggleMealType = (type: string) => {
    setSelectedMealType(selectedMealType === type ? undefined : type);
  };

  if (!entry) return null;

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={handleClose}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.overlay}
      >
        <Pressable style={styles.overlay} onPress={handleClose}>
          <Pressable
            style={[
              styles.container,
              { backgroundColor: colors.background.card },
            ]}
            onPress={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <View style={styles.header}>
              <Text variant="subheading" style={{ color: colors.text.primary }}>
                Editar Entrada
              </Text>
              <Pressable style={styles.closeButton} onPress={handleClose}>
                <Ionicons name="close" size={24} color={colors.text.secondary} />
              </Pressable>
            </View>

            {/* Food Name */}
            <Text
              variant="body"
              style={[styles.foodName, { color: colors.text.primary }]}
            >
              {entry.food.name}
            </Text>

            {/* Quantity Input */}
            <View style={styles.inputContainer}>
              <Text
                variant="caption"
                style={[styles.inputLabel, { color: colors.text.secondary }]}
              >
                Cantidad
              </Text>
              <View style={styles.inputRow}>
                <TextInput
                  style={[
                    styles.input,
                    {
                      backgroundColor: colors.input.background,
                      color: colors.text.primary,
                      borderColor: colors.border,
                    },
                  ]}
                  value={quantity}
                  onChangeText={setQuantity}
                  keyboardType="numeric"
                  placeholder="0"
                  placeholderTextColor={colors.text.secondary}
                />
                <Text
                  variant="body"
                  style={[styles.unitLabel, { color: colors.text.secondary }]}
                >
                  g
                </Text>
              </View>
            </View>

            {/* Nutrition Preview */}
            {nutritionPreview && (
              <View
                style={[
                  styles.nutritionPreview,
                  { backgroundColor: colors.input.background },
                ]}
              >
                <View style={styles.nutritionRow}>
                  <Text
                    variant="caption"
                    style={{ color: colors.text.secondary }}
                  >
                    Calorías
                  </Text>
                  <Text
                    variant="caption"
                    style={{ color: colors.brand.primary, fontWeight: "600" }}
                  >
                    {nutritionPreview.calories} kcal
                  </Text>
                </View>
                <View style={styles.nutritionRow}>
                  <Text
                    variant="caption"
                    style={{ color: colors.text.secondary }}
                  >
                    Proteína
                  </Text>
                  <Text variant="caption" style={{ color: colors.text.primary }}>
                    {nutritionPreview.protein}g
                  </Text>
                </View>
                <View style={styles.nutritionRow}>
                  <Text
                    variant="caption"
                    style={{ color: colors.text.secondary }}
                  >
                    Carbos
                  </Text>
                  <Text variant="caption" style={{ color: colors.text.primary }}>
                    {nutritionPreview.carbs}g
                  </Text>
                </View>
                <View style={styles.nutritionRow}>
                  <Text
                    variant="caption"
                    style={{ color: colors.text.secondary }}
                  >
                    Grasas
                  </Text>
                  <Text variant="caption" style={{ color: colors.text.primary }}>
                    {nutritionPreview.fat}g
                  </Text>
                </View>
              </View>
            )}

            {/* Meal Type Selector */}
            <View style={styles.mealTypeContainer}>
              <Text
                variant="caption"
                style={[styles.inputLabel, { color: colors.text.secondary }]}
              >
                Tipo de comida (opcional)
              </Text>
              <View style={styles.mealTypeOptions}>
                {MEAL_TYPE_OPTIONS.map((type) => {
                  const isSelected = selectedMealType === type;
                  return (
                    <Pressable
                      key={type}
                      style={[
                        styles.mealTypeChip,
                        {
                          backgroundColor: isSelected
                            ? colors.brand.primary
                            : colors.background.main,
                          borderColor: isSelected
                            ? colors.brand.primary
                            : colors.border,
                        },
                      ]}
                      onPress={() => toggleMealType(type)}
                    >
                      <Text
                        variant="caption"
                        style={{
                          color: isSelected ? "#FFFFFF" : colors.text.secondary,
                          fontWeight: isSelected ? "600" : "400",
                        }}
                      >
                        {type}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
            </View>

            {/* Action Buttons */}
            <View style={styles.buttonContainer}>
              <Pressable
                style={[
                  styles.button,
                  styles.cancelButton,
                  { borderColor: colors.border },
                ]}
                onPress={handleClose}
              >
                <Text variant="body" style={{ color: colors.text.secondary }}>
                  Cancelar
                </Text>
              </Pressable>
              <Pressable
                style={[
                  styles.button,
                  styles.saveButton,
                  {
                    backgroundColor: colors.brand.primary,
                    opacity: isLoading ? 0.6 : 1,
                  },
                ]}
                onPress={handleSave}
                disabled={isLoading}
              >
                <Text variant="body" style={{ color: "#FFFFFF", fontWeight: "600" }}>
                  {isLoading ? "Guardando..." : "Guardar"}
                </Text>
              </Pressable>
            </View>
          </Pressable>
        </Pressable>
      </KeyboardAvoidingView>
    </Modal>
  );
}
