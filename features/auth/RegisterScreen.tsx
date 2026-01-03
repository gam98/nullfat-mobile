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

import { RegisterFormData, registerSchema } from "./schemas";
import { styles } from "./styles";

export function RegisterScreen() {
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const colors = useAppTheme();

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
      // TODO: Implement actual registration logic
      console.log("Register data:", data);
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500));
      // Navigate to main app on success
      router.replace("/(tabs)");
    } catch (err) {
      setError("Registration failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSignIn = () => {
    router.back();
  };

  const handleSocialLogin = (provider: "google" | "facebook") => {
    // TODO: Implement social login
    console.log("Social login:", provider);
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
        {/* Logo & Header */}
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
            Create Account
          </Text>
          <Text
            variant="body"
            style={[styles.subtitle, { color: colors.text.secondary }]}
          >
            Sign up to get started
          </Text>
        </View>

        {/* Error Banner */}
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

        {/* Form */}
        <View style={styles.form}>
          <FormInput
            name="name"
            control={control}
            label="Name"
            placeholder="Your full name"
            error={errors.name}
            autoComplete="name"
          />

          <FormInput
            name="email"
            control={control}
            label="Email"
            placeholder="example@email.com"
            error={errors.email}
            keyboardType="email-address"
            autoCapitalize="none"
            autoComplete="email"
          />

          <FormInput
            name="password"
            control={control}
            label="Password"
            placeholder="••••••••"
            error={errors.password}
            secureTextEntry
            autoComplete="new-password"
          />

          <FormInput
            name="confirmPassword"
            control={control}
            label="Confirm Password"
            placeholder="••••••••"
            error={errors.confirmPassword}
            secureTextEntry
            autoComplete="new-password"
          />

          <Button
            title="SIGN UP"
            onPress={handleSubmit(onSubmit)}
            loading={isLoading}
            style={[
              styles.submitButton,
              { backgroundColor: colors.brand.secondary },
            ]}
          />
        </View>

        {/* Divider */}
        <View style={styles.dividerContainer}>
          <View
            style={[styles.dividerLine, { backgroundColor: colors.border }]}
          />
          <Text style={[styles.dividerText, { color: colors.text.secondary }]}>
            Or Sign Up With
          </Text>
          <View
            style={[styles.dividerLine, { backgroundColor: colors.border }]}
          />
        </View>

        {/* Social Login */}
        <View style={styles.socialContainer}>
          <TouchableOpacity
            style={[styles.socialButton, { borderColor: colors.border }]}
            onPress={() => handleSocialLogin("google")}
          >
            <Text style={{ fontSize: 20 }}>G</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.socialButton, { borderColor: colors.border }]}
            onPress={() => handleSocialLogin("facebook")}
          >
            <Text style={{ fontSize: 20, color: "#1877F2" }}>f</Text>
          </TouchableOpacity>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={[styles.footerText, { color: colors.text.secondary }]}>
            Already have an account?
          </Text>
          <TouchableOpacity onPress={handleSignIn}>
            <Text style={[styles.footerLink, { color: colors.brand.primary }]}>
              Sign In
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
