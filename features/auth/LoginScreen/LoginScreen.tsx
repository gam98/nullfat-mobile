import { Image } from "expo-image";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  TouchableOpacity,
  View,
} from "react-native";

import { Button, FormInput, Text } from "@/components/ui";
import { useAppTheme } from "@/hooks/use-app-theme";

import { useLoginScreen } from "../hooks/use-login-screen";
import { styles } from "./styles";

export function LoginScreen() {
  const colors = useAppTheme();
  const {
    control,
    errors,
    isPending,
    onSubmit,
    handleForgotPassword,
    handleSignUp,
  } = useLoginScreen();

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: colors.background.main }]}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.logoContainer}>
          <Image
            source={require("@/assets/images/logo.png")}
            style={styles.logo}
            contentFit="contain"
          />
          <Text
            variant="heading"
            style={[styles.title, { color: colors.text.primary }]}
          >
            Bienvenido
          </Text>
          <Text
            variant="body"
            style={[styles.subtitle, { color: colors.text.secondary }]}
          >
            Inicia sesión para continuar
          </Text>
        </View>

        {/* Form */}
        <View style={styles.form}>
          <FormInput
            name="email"
            control={control}
            label="Correo electrónico"
            placeholder="example@email.com"
            error={errors.email}
            keyboardType="email-address"
            autoCapitalize="none"
            autoComplete="email"
          />

          <FormInput
            name="password"
            control={control}
            label="Contraseña"
            placeholder="••••••••"
            error={errors.password}
            secureTextEntry
            autoComplete="password"
          />

          <TouchableOpacity
            style={styles.forgotPassword}
            onPress={handleForgotPassword}
          >
            <Text
              style={[
                styles.forgotPasswordText,
                { color: colors.brand.secondary },
              ]}
            >
              ¿Olvidaste tu contraseña?
            </Text>
          </TouchableOpacity>

          <Button
            title="INGRESAR"
            onPress={onSubmit}
            loading={isPending}
            style={[
              styles.submitButton,
              { backgroundColor: colors.brand.secondary },
            ]}
          />
        </View>

        <View style={styles.footer}>
          <Text style={[styles.footerText, { color: colors.text.secondary }]}>
            ¿No tienes una cuenta?
          </Text>
          <TouchableOpacity onPress={handleSignUp}>
            <Text style={[styles.footerLink, { color: colors.brand.primary }]}>
              Registrate
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
