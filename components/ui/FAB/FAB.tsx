import * as Haptics from "expo-haptics";
import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { useAppTheme } from "@/hooks/use-app-theme";
import { spacing } from "@/theme";

export interface FABProps {
  onPress: () => void;
  icon?: string;
  size?: number;
}

export function FAB({ onPress, icon = "plus", size = 56 }: FABProps) {
  const colors = useAppTheme();

  const handlePress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    onPress();
  };

  return (
    <View style={styles.container}>
      <Pressable
        onPress={handlePress}
        style={({ pressed }) => [
          styles.button,
          {
            backgroundColor: colors.brand.primary,
            width: size,
            height: size,
            borderRadius: size / 2,
            opacity: pressed ? 0.8 : 1,
          },
        ]}
      >
        <Text style={styles.icon}>+</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    bottom: spacing.xl,
    right: spacing.lg,
    zIndex: 1000,
  },
  button: {
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    elevation: 8,
  },
  icon: {
    color: "#FFF",
    fontSize: 32,
    fontWeight: "300",
  },
});
