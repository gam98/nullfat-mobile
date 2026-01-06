import { zodResolver } from "@hookform/resolvers/zod";
import { Image } from "expo-image";
import { router } from "expo-router";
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
import { ApiError } from "@/lib/api";
import { getErrorMessage } from "@/lib/error-messages";

import { useRegister } from "../hooks/use-register";
import { RegisterFormData, registerSchema } from "../schemas";
import { styles } from "./styles";

export function RegisterScreen() {
  const colors = useAppTheme();
  const { mutate: register, isPending, error, reset } = useRegister();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: { name: "", email: "", password: "", confirmPassword: "" },
  });

  const onSubmit = (data: RegisterFormData) => {
    // Extract only the fields needed for API (exclude confirmPassword)
    const { confirmPassword, ...registerData } = data;
    register(registerData);
  };

  const handleSignIn = () => {
    router.back();
  };

  const errorMessage =
    error instanceof ApiError
      ? getErrorMessage(error.code)
      : error?.message || null;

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

        {errorMessage && (
          <View
            style={[
              styles.errorBanner,
              { backgroundColor: `${colors.status.error}15` },
            ]}
          >
            <Text
              style={[styles.errorBannerText, { color: colors.status.error }]}
            >
              {errorMessage}
            </Text>
            <TouchableOpacity onPress={() => reset()}>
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
            loading={isPending}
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
