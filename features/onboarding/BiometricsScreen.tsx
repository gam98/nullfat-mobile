import { zodResolver } from "@hookform/resolvers/zod";
import { router } from "expo-router";
import { useForm } from "react-hook-form";
import {
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    View,
} from "react-native";

import {
    Button,
    FormInput,
    SelectableCard,
    StepIndicator,
    Text,
} from "@/components/ui";
import {
    BiometricsFormData,
    biometricsSchema,
} from "@/features/profile/schemas";
import { useAppTheme } from "@/hooks/use-app-theme";
import { Sex, useOnboardingStore } from "@/store/onboarding-store";

export default function BiometricsScreen() {
  const colors = useAppTheme();
  const { biometrics, setBiometrics, nextStep } = useOnboardingStore();

  const {
    control,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<BiometricsFormData>({
    resolver: zodResolver(biometricsSchema),
    defaultValues: {
      sex: biometrics.sex ?? undefined,
      age: biometrics.age?.toString() ?? "",
      height: biometrics.height?.toString() ?? "",
      weight: biometrics.weight?.toString() ?? "",
    },
  });

  const selectedSex = watch("sex");

  const onSubmit = (data: BiometricsFormData) => {
    setBiometrics({
      sex: data.sex as Sex,
      age: parseInt(data.age, 10),
      height: parseFloat(data.height),
      weight: parseFloat(data.weight),
    });
    nextStep();
    router.push("/onboarding/activity" as never);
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
        <StepIndicator totalSteps={4} currentStep={0} />

        <View style={styles.header}>
          <Text variant="heading" style={{ color: colors.text.primary }}>
            Datos Biométricos
          </Text>
          <Text
            variant="body"
            style={[styles.subtitle, { color: colors.text.secondary }]}
          >
            Necesitamos esta información para calcular tus necesidades
            nutricionales
          </Text>
        </View>

        <View style={styles.form}>
          <Text
            variant="body"
            style={[styles.label, { color: colors.text.primary }]}
          >
            Sexo
          </Text>
          <SelectableCard
            title="Masculino"
            icon={<Text style={{ fontSize: 24 }}>👨</Text>}
            selected={selectedSex === "male"}
            onPress={() => setValue("sex", "male", { shouldValidate: true })}
          />
          <SelectableCard
            title="Femenino"
            icon={<Text style={{ fontSize: 24 }}>👩</Text>}
            selected={selectedSex === "female"}
            onPress={() => setValue("sex", "female", { shouldValidate: true })}
          />
          {errors.sex && (
            <Text style={[styles.error, { color: colors.status.error }]}>
              {errors.sex.message}
            </Text>
          )}

          <FormInput
            name="age"
            control={control}
            label="Edad"
            placeholder="25"
            error={errors.age}
            keyboardType="numeric"
          />

          <FormInput
            name="height"
            control={control}
            label="Altura (metros)"
            placeholder="1.72"
            error={errors.height}
            keyboardType="decimal-pad"
          />

          <FormInput
            name="weight"
            control={control}
            label="Peso actual (kg)"
            placeholder="90"
            error={errors.weight}
            keyboardType="decimal-pad"
          />
        </View>

        <Button
          title="Continuar"
          onPress={handleSubmit(onSubmit)}
          style={[styles.button, { backgroundColor: colors.brand.primary }]}
        />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: 24,
    paddingTop: 60,
  },
  header: {
    marginBottom: 24,
  },
  subtitle: {
    marginTop: 8,
  },
  form: {
    marginBottom: 24,
  },
  label: {
    fontWeight: "600",
    marginBottom: 8,
    marginTop: 16,
  },
  error: {
    fontSize: 12,
    marginTop: 4,
  },
  button: {
    marginTop: 16,
  },
});