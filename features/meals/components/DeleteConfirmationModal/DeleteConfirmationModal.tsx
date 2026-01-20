import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import React from "react";
import { Modal, Pressable, View } from "react-native";

import { Text } from "@/components/ui";
import { useAppTheme } from "@/hooks/use-app-theme";

import { styles } from "./styles";

export interface DeleteConfirmationModalProps {
  visible: boolean;
  foodName: string;
  onClose: () => void;
  onConfirm: () => void;
  isLoading?: boolean;
}

export function DeleteConfirmationModal({
  visible,
  foodName,
  onClose,
  onConfirm,
  isLoading = false,
}: DeleteConfirmationModalProps) {
  const colors = useAppTheme();

  const handleConfirm = () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
    onConfirm();
  };

  const handleClose = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onClose();
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={handleClose}
    >
      <Pressable style={styles.overlay} onPress={handleClose}>
        <Pressable
          style={[styles.container, { backgroundColor: colors.background.card }]}
          onPress={(e) => e.stopPropagation()}
        >
          {/* Warning Icon */}
          <View style={styles.iconContainer}>
            <Ionicons name="warning" size={32} color="#EF4444" />
          </View>

          {/* Title */}
          <Text
            variant="subheading"
            style={[styles.title, { color: colors.text.primary }]}
          >
            ¿Eliminar entrada?
          </Text>

          {/* Message */}
          <Text
            variant="body"
            style={[styles.message, { color: colors.text.secondary }]}
          >
            Estás a punto de eliminar:
          </Text>

          {/* Food Name */}
          <Text
            variant="body"
            style={[styles.foodName, { color: colors.text.primary }]}
          >
            {foodName}
          </Text>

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
                styles.deleteButton,
                { opacity: isLoading ? 0.6 : 1 },
              ]}
              onPress={handleConfirm}
              disabled={isLoading}
            >
              <Text
                variant="body"
                style={{ color: "#FFFFFF", fontWeight: "600" }}
              >
                {isLoading ? "Eliminando..." : "Eliminar"}
              </Text>
            </Pressable>
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
}
