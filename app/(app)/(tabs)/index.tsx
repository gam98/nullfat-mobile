import { StyleSheet, View } from "react-native";

import { Text } from "@/components/ui";
import { useAppTheme } from "@/hooks/use-app-theme";

export default function HomeScreen() {
  const colors = useAppTheme();

  return (
    <View
      style={[styles.container, { backgroundColor: colors.background.main }]}
    >
      <Text variant="heading" style={{ color: colors.text.primary }}>
        Inicio
      </Text>
      <Text
        variant="body"
        style={{ color: colors.text.secondary, marginTop: 8 }}
      >
        Bienvenido a NullFat
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },
});
