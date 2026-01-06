import { zodResolver } from "@hookform/resolvers/zod";
import { router } from "expo-router";
import { useForm } from "react-hook-form";
import { ScrollView, StyleSheet, View } from "react-native";

import {
    Button,
    FormInput,
    SelectableCard,
    StepIndicator,
    Text,
} from "@/components/ui";
import { GoalFormData, goalSchema } from "@/features/profile/schemas";
import { useAppTheme } from "@/hooks/use-app-theme";
import { Goal, useOnboardingStore } from "@/store/onboarding-store";

const GOAL_OPTIONS: {
  goal: Goal;
  title: string;
  description: string;
  icon: string;
}[] = [
  {
    goal: "lose",
    title: "Perder Grasa",
    description: "Déficit calórico para quemar grasa",
    icon: "🔥",
  },
  {
    goal: "maintain",
    title: "Mantener Peso",
    description: "Mantener tu composición actual",
    icon: "⚖️",
  },
  {
    goal: "gain",
    title: "Ganar Músculo",
    description: "Superávit calórico para volumen",
    icon: "💪",
  },
];

export default function GoalScreen() {
  const colors = useAppTheme();
  const { goalData, setGoalData, nextStep, prevStep, biometrics } =
    useOnboardingStore();

  const {
    control,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<GoalFormData>({
    resolver: zodResolver(goalSchema),
    defaultValues: {
      goal: goalData.goal ?? undefined,
      targetWeight:
        goalData.targetWeight?.toString() ??
        biometrics.weight?.toString() ??
        "",
    },
  });

  const selectedGoal = watch("goal");
  const showTargetWeight = selectedGoal === "lose" || selectedGoal === "gain";

  const onSubmit = (data: GoalFormData) => {
    setGoalData({
      goal: data.goal as Goal,
      targetWeight: data.targetWeight ? parseFloat(data.targetWeight) : null,
    });
    nextStep();
    router.push("/onboarding/plan" as never);
  };

  const handleBack = () => {
    prevStep();
    router.back();
  };

  return (
    <View
      style={[styles.container, { backgroundColor: colors.background.main }]}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <StepIndicator totalSteps={4} currentStep={2} />

        <View style={styles.header}>
          <Text variant="heading" style={{ color: colors.text.primary }}>
            Tu Objetivo
          </Text>
          <Text
            variant="body"
            style={[styles.subtitle, { color: colors.text.secondary }]}
          >
            ¿Qué quieres lograr?
          </Text>
        </View>

        <View style={styles.options}>
          {GOAL_OPTIONS.map((option) => (
            <SelectableCard
              key={option.goal}
              title={option.title}
              description={option.description}
              icon={<Text style={{ fontSize: 28 }}>{option.icon}</Text>}
              selected={selectedGoal === option.goal}
              onPress={() =>
                setValue("goal", option.goal, { shouldValidate: true })
              }
            />
          ))}
          {errors.goal && (
            <Text style={[styles.error, { color: colors.status.error }]}>
              {errors.goal.message}
            </Text>
          )}
        </View>

        {showTargetWeight && (
          <View style={styles.targetSection}>
            <FormInput
              name="targetWeight"
              control={control}
              label={`Peso objetivo (kg) - Actual: ${biometrics.weight}kg`}
              placeholder="80"
              error={errors.targetWeight}
              keyboardType="decimal-pad"
            />
          </View>
        )}
      </ScrollView>

      <View
        style={[styles.footer, { backgroundColor: colors.background.main }]}
      >
        <Button
          title="Atrás"
          variant="outline"
          onPress={handleBack}
          style={styles.backButton}
        />
        <Button
          title="Ver Mi Plan"
          onPress={handleSubmit(onSubmit)}
          style={[
            styles.continueButton,
            { backgroundColor: colors.brand.primary },
          ]}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: 24,
    paddingTop: 60,
    paddingBottom: 120,
  },
  header: {
    marginBottom: 24,
  },
  subtitle: {
    marginTop: 8,
  },
  options: {
    marginTop: 8,
  },
  targetSection: {
    marginTop: 24,
  },
  error: {
    fontSize: 12,
    marginTop: 4,
  },
  footer: {
    flexDirection: "row",
    padding: 24,
    paddingBottom: 40,
    gap: 12,
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
  },
  backButton: {
    flex: 1,
  },
  continueButton: {
    flex: 2,
  },
});