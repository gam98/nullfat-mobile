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

import { useLogin } from "./hooks/use-login";
import { LoginFormData, loginSchema } from "./schemas";
import { styles } from "./styles";

export function LoginScreen() {
  const colors = useAppTheme();
  const { mutate: login, isPending, error, reset } = useLogin();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  const onSubmit = (data: LoginFormData) => {
    login(data);
  };

  const handleForgotPassword = () => {
    // TODO: Navigate to forgot password screen
    console.log("Forgot password");
  };

  const handleSignUp = () => {
    router.push("/sign-up");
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
            Welcome
          </Text>
          <Text
            variant="body"
            style={[styles.subtitle, { color: colors.text.secondary }]}
          >
            Enter your account here
          </Text>
        </View>

        {/* Error Banner */}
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
