import { router } from "expo-router";
import { ScrollView, StyleSheet, View } from "react-native";

import { Button, SelectableCard, StepIndicator, Text } from "@/components/ui";
import { useAppTheme } from "@/hooks/use-app-theme";
import { ActivityLevel, useOnboardingStore } from "@/store/onboarding-store";

const ACTIVITY_OPTIONS: {
  level: ActivityLevel;
  title: string;
  description: string;
  icon: string;
}[] = [
  {
    level: "sedentary",
    title: "Sedentario",
    description: "Poco o nada de ejercicio",
    icon: "🪑",
  },
  {
    level: "light",
    title: "Ligero",
    description: "Ejercicio 1-3 días/semana",
    icon: "🚶",
  },
  {
    level: "moderate",
    title: "Moderado",
    description: "Ejercicio 3-5 días/semana",
    icon: "🏃",
  },
  {
    level: "high",
    title: "Alto",
    description: "Ejercicio intenso 6-7 días/semana",
    icon: "💪",
  },
];

export default function ActivityScreen() {
  const colors = useAppTheme();
  const { activityLevel, setActivityLevel, nextStep, prevStep } =
    useOnboardingStore();

  const handleSelect = (level: ActivityLevel) => {
    setActivityLevel(level);
  };

  const handleContinue = () => {
    if (!activityLevel) return;
    nextStep();
    router.push("/onboarding/goal" as never);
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
        <StepIndicator totalSteps={4} currentStep={1} />

        <View style={styles.header}>
          <Text variant="heading" style={{ color: colors.text.primary }}>
            Nivel de Actividad
          </Text>
          <Text
            variant="body"
            style={[styles.subtitle, { color: colors.text.secondary }]}
          >
            ¿Cuánto ejercicio realizas normalmente?
          </Text>
        </View>

        <View style={styles.options}>
          {ACTIVITY_OPTIONS.map((option) => (
            <SelectableCard
              key={option.level}
              title={option.title}
              description={option.description}
              icon={<Text style={{ fontSize: 28 }}>{option.icon}</Text>}
              selected={activityLevel === option.level}
              onPress={() => handleSelect(option.level)}
            />
          ))}
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Button
          title="Atrás"
          variant="outline"
          onPress={handleBack}
          style={styles.backButton}
        />
        <Button
          title="Continuar"
          onPress={handleContinue}
          disabled={!activityLevel}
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
    paddingBottom: 100,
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
