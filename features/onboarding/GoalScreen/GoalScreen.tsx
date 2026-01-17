import { ScrollView, View } from "react-native";

import {
  Button,
  FormInput,
  SelectableCard,
  StepIndicator,
  Text,
} from "@/components/ui";
import { Goal } from "@/features/onboarding/types";
import { useAppTheme } from "@/hooks/use-app-theme";

import { useGoalScreen } from "../hooks/use-goal-screen";
import { styles } from "./styles";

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
  const {
    control,
    errors,
    selectedGoal,
    showTargetWeight,
    biometrics,
    setValue,
    onSubmit,
    handleBack,
    isPending,
  } = useGoalScreen();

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
          disabled={isPending}
          style={styles.backButton}
        />
        <Button
          title={isPending ? "Guardando..." : "Generar Plan Nutricional"}
          onPress={onSubmit}
          disabled={isPending}
          style={[
            styles.continueButton,
            { backgroundColor: colors.brand.primary },
          ]}
        />
      </View>
    </View>
  );
}
