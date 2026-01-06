import { router } from "expo-router";
import { StyleSheet, View } from "react-native";

import { Button, Text } from "@/components/ui";
import { useAppTheme } from "@/hooks/use-app-theme";
import { useAuthStore } from "@/store/auth-store";

export default function ProfileScreen() {
  const colors = useAppTheme();
  const signOut = useAuthStore((state) => state.signOut);

  const handleSignOut = () => {
    signOut();
  };

  const handleConfigureProfile = () => {
    router.push("/onboarding/biometrics" as never);
  };

  return (
    <View
      style={[styles.container, { backgroundColor: colors.background.main }]}
    >
      <View style={styles.content}>
        <View style={styles.avatarContainer}>
          <View
            style={[styles.avatar, { backgroundColor: colors.brand.primary }]}
          >
            <Text style={styles.avatarText}>U</Text>
          </View>
        </View>

        <Text variant="heading" style={{ color: colors.text.primary }}>
          Usuario
        </Text>
        <Text
          variant="body"
          style={{ color: colors.text.secondary, marginTop: 4 }}
        >
          usuario@email.com
        </Text>

        <Button
          title="Configurar Perfil Nutricional"
          onPress={handleConfigureProfile}
          style={[
            styles.configButton,
            { backgroundColor: colors.brand.primary },
          ]}
        />
      </View>

      <View style={styles.buttonContainer}>
        <Button
          title="Cerrar Sesión"
          variant="outline"
          onPress={handleSignOut}
          style={{ borderColor: colors.status.error }}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    paddingTop: 80,
  },
  content: {
    flex: 1,
    alignItems: "center",
  },
  avatarContainer: {
    marginBottom: 16,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: "center",
    alignItems: "center",
  },
  avatarText: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#FFFFFF",
  },
  configButton: {
    marginTop: 32,
    width: "100%",
  },
  buttonContainer: {
    paddingBottom: 32,
  },
});
