import { Ionicons } from "@expo/vector-icons";
import { ScrollView, View } from "react-native";

import { Text } from "@/components/ui";
import { useUser } from "@/features/auth/hooks/use-user";
import { useAppTheme } from "@/hooks/use-app-theme";

import { MenuItem } from "../components/MenuItem/MenuItem";
import { useProfileScreen } from "../hooks/use-profile-screen";
import { styles } from "./styles";

export function ProfileScreen() {
  const colors = useAppTheme();
  const { user } = useUser();
  const {
    handleSignOut,
    handleConfigureProfile,
    handleToggleTheme,
    getThemeLabel,
  } = useProfileScreen();

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background.main }]}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
    >
      {/* Header con Avatar */}
      <View style={styles.header}>
        <View
          style={[
            styles.avatarContainer,
            {
              backgroundColor: colors.brand.primary,
              shadowColor: colors.brand.primary,
            },
          ]}
        >
          <Ionicons name="person" size={48} color="#FFFFFF" />
        </View>
        <View style={styles.userInfo}>
          <Text
            variant="subheading"
            style={[styles.userName, { color: colors.text.primary }]}
          >
            Hola!
          </Text>
          <Text
            variant="body"
            style={[styles.userEmail, { color: colors.text.secondary }]}
          >
            {user?.email || "Cargando..."}
          </Text>
        </View>
      </View>

      {/* Sección de Configuración Personal */}
      <View style={styles.section}>
        <Text
          variant="caption"
          style={[styles.sectionTitle, { color: colors.text.secondary }]}
        >
          MI PERFIL
        </Text>
        <View
          style={[
            styles.menuCard,
            {
              backgroundColor: colors.background.card,
              borderColor: colors.border,
            },
          ]}
        >
          <MenuItem
            icon="body-outline"
            label="Perfil Nutricional"
            subtitle="Configura tus objetivos y metas"
            onPress={handleConfigureProfile}
          />
          <View style={[styles.divider, { backgroundColor: colors.border }]} />
          <MenuItem
            icon="fitness-outline"
            label="Actividad Física"
            subtitle="Nivel de actividad y ejercicio"
            onPress={() => {}}
          />
          <View style={[styles.divider, { backgroundColor: colors.border }]} />
          <MenuItem
            icon="scale-outline"
            label="Historial de Peso"
            subtitle="Seguimiento de tu progreso"
            onPress={() => {}}
          />
        </View>
      </View>

      {/* Sección de Preferencias */}
      <View style={styles.section}>
        <Text
          variant="caption"
          style={[styles.sectionTitle, { color: colors.text.secondary }]}
        >
          PREFERENCIAS
        </Text>
        <View
          style={[
            styles.menuCard,
            {
              backgroundColor: colors.background.card,
              borderColor: colors.border,
            },
          ]}
        >
          <MenuItem
            icon="notifications-outline"
            label="Notificaciones"
            subtitle="Recordatorios y alertas"
            onPress={() => {}}
            iconColor={colors.brand.secondary}
          />
          <View style={[styles.divider, { backgroundColor: colors.border }]} />
          <MenuItem
            icon="moon-outline"
            label="Apariencia"
            subtitle={`Tema actual: ${getThemeLabel()}`}
            onPress={handleToggleTheme}
            iconColor={colors.brand.secondary}
          />
        </View>
      </View>

      {/* Sección de Soporte */}
      <View style={styles.section}>
        <Text
          variant="caption"
          style={[styles.sectionTitle, { color: colors.text.secondary }]}
        >
          SOPORTE
        </Text>
        <View
          style={[
            styles.menuCard,
            {
              backgroundColor: colors.background.card,
              borderColor: colors.border,
            },
          ]}
        >
          <MenuItem
            icon="help-circle-outline"
            label="Ayuda y FAQ"
            onPress={() => {}}
            iconColor={colors.status.success}
          />
          <View style={[styles.divider, { backgroundColor: colors.border }]} />
          <MenuItem
            icon="document-text-outline"
            label="Términos y Condiciones"
            onPress={() => {}}
            iconColor={colors.status.success}
          />
          <View style={[styles.divider, { backgroundColor: colors.border }]} />
          <MenuItem
            icon="shield-checkmark-outline"
            label="Política de Privacidad"
            onPress={() => {}}
            iconColor={colors.status.success}
          />
        </View>
      </View>

      {/* Cerrar Sesión */}
      <View style={styles.section}>
        <View
          style={[
            styles.menuCard,
            {
              backgroundColor: colors.background.card,
              borderColor: colors.border,
            },
          ]}
        >
          <MenuItem
            icon="log-out-outline"
            label="Cerrar Sesión"
            onPress={handleSignOut}
            iconColor={colors.status.error}
            showChevron={false}
          />
        </View>
      </View>

      {/* Versión de la App */}
      <Text
        variant="caption"
        style={[styles.versionText, { color: colors.text.secondary }]}
      >
        NullFat v1.0.0
      </Text>
    </ScrollView>
  );
}
