import { zodResolver } from "@hookform/resolvers/zod";
import { Image } from "expo-image";
import { router } from "expo-router";
import { useState } from "react";
import { useForm } from "react-hook-form";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  TouchableOpacity,
  View,
} from "react-native";

import { Button, FormInput, Text } from "@/components/ui";
import { useAppTheme } from "@/hooks/use-app-theme";
import { useAuthStore } from "@/store/auth-store";

import { RegisterFormData, registerSchema } from "./schemas";
import { styles } from "./styles";

export function RegisterScreen() {
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const colors = useAppTheme();
  const signIn = useAuthStore((state) => state.signIn);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: { name: "", email: "", password: "", confirmPassword: "" },
  });

  const onSubmit = async (data: RegisterFormData) => {
    setError(null);
    setIsLoading(true);

    try {
      // TODO: Implement actual registration API call
      console.log("Register data:", data);
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500));
      // Sign in with mock token - Stack.Protected will handle navigation
      signIn("mock-jwt-token");
    } catch (err) {
      setError("Error al registrar. Intenta de nuevo.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSignIn = () => {
    router.back();
  };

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
            Crear Cuenta
          </Text>
          <Text
            variant="body"
            style={[styles.subtitle, { color: colors.text.secondary }]}
          >
            Regístrate para comenzar
          </Text>
        </View>

        {error && (
          <View
            style={[
              styles.errorBanner,
              { backgroundColor: `${colors.status.error}15` },
            ]}
          >
            <Text
              style={[styles.errorBannerText, { color: colors.status.error }]}
            >
              {error}
            </Text>
            <TouchableOpacity onPress={() => setError(null)}>
              <Text style={{ color: colors.status.error }}>✕</Text>
            </TouchableOpacity>
          </View>
        )}

        <View style={styles.form}>
          <FormInput
            name="name"
            control={control}
            label="Nombre"
            placeholder="Tu nombre completo"
            error={errors.name}
            autoComplete="name"
          />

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
            autoComplete="new-password"
          />

          <FormInput
            name="confirmPassword"
            control={control}
            label="Confirmar Contraseña"
            placeholder="••••••••"
            error={errors.confirmPassword}
            secureTextEntry
            autoComplete="new-password"
          />

          <Button
            title="REGISTRARSE"
            onPress={handleSubmit(onSubmit)}
            loading={isLoading}
            style={[
              styles.submitButton,
              { backgroundColor: colors.brand.secondary },
            ]}
          />
        </View>

        <View style={styles.footer}>
          <Text style={[styles.footerText, { color: colors.text.secondary }]}>
            ¿Ya tienes una cuenta?
          </Text>
          <TouchableOpacity onPress={handleSignIn}>
            <Text style={[styles.footerLink, { color: colors.brand.primary }]}>
              Iniciar Sesión
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
