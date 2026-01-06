import { router } from "expo-router";
import { useEffect } from "react";
import { ScrollView, StyleSheet, View } from "react-native";

import { Button, StepIndicator, Text } from "@/components/ui";
import { useCreateProfile } from "@/features/profile";
import { useAppTheme } from "@/hooks/use-app-theme";
import { calculateMacros } from "@/lib/nutrition-calculator";
import { useOnboardingStore } from "@/store/onboarding-store";

export default function PlanScreen() {
  const colors = useAppTheme();
  const {
    biometrics,
    activityLevel,
    goalData,
    macroPlan,
    setMacroPlan,
    complete,
    reset,
    prevStep,
  } = useOnboardingStore();

  const { mutate: createProfile, isPending } = useCreateProfile();

  // Calculate macros when screen loads
  useEffect(() => {
    if (
      biometrics.sex &&
      biometrics.age &&
      biometrics.height &&
      biometrics.weight &&
      activityLevel &&
      goalData.goal
    ) {
      const result = calculateMacros({
        sex: biometrics.sex,
        age: biometrics.age,
        height: biometrics.height,
        weight: biometrics.weight,
        activityLevel,
        goal: goalData.goal,
        targetWeight: goalData.targetWeight ?? undefined,
      });

      setMacroPlan({
        calories: result.calories,
        protein: result.protein,
        fats: result.fats,
        carbs: result.carbs,
      });
    }
  }, [biometrics, activityLevel, goalData, setMacroPlan]);

  const handleAccept = () => {
    if (
      !biometrics.sex ||
      !biometrics.age ||
      !biometrics.height ||
      !biometrics.weight ||
      !activityLevel ||
      !goalData.goal ||
      !macroPlan
    ) {
      return;
    }

    createProfile(
      {
        biometrics: {
          sex: biometrics.sex,
          age: biometrics.age,
          height: biometrics.height,
          weight: biometrics.weight,
        },
        activityLevel,
        goalData: {
          goal: goalData.goal,
          targetWeight: goalData.targetWeight,
        },
        macroPlan,
      },
      {
        onSuccess: () => {
          complete();
          reset();
          router.replace("/(tabs)/profile" as never);
        },
      }
    );
  };

  const handleBack = () => {
    prevStep();
    router.back();
  };

  const getGoalLabel = () => {
    switch (goalData.goal) {
      case "lose":
        return "Perder Grasa";
      case "maintain":
        return "Mantener Peso";
      case "gain":
        return "Ganar Músculo";
      default:
        return "";
    }
  };

  if (!macroPlan) {
    return (
      <View
        style={[styles.container, { backgroundColor: colors.background.main }]}
      >
        <View style={styles.loadingContainer}>
          <Text style={{ color: colors.text.primary }}>
            Calculando tu plan...
          </Text>
        </View>
      </View>
    );
  }

  return (
    <View
      style={[styles.container, { backgroundColor: colors.background.main }]}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <StepIndicator totalSteps={4} currentStep={3} />

        <View style={styles.header}>
          <Text variant="heading" style={{ color: colors.text.primary }}>
            Tu Plan Personalizado
          </Text>
          <Text
            variant="body"
            style={[styles.subtitle, { color: colors.text.secondary }]}
          >
            Basado en tus datos y objetivo: {getGoalLabel()}
          </Text>
        </View>

        {/* Calories Card */}
        <View
          style={[
            styles.caloriesCard,
            { backgroundColor: colors.brand.primary },
          ]}
        >
          <Text style={styles.caloriesLabel}>Calorías Diarias</Text>
          <Text style={styles.caloriesValue}>{macroPlan.calories}</Text>
          <Text style={styles.caloriesUnit}>kcal</Text>
        </View>

        {/* Macros Grid */}
        <View style={styles.macrosGrid}>
          <View
            style={[
              styles.macroCard,
              { backgroundColor: colors.background.card },
            ]}
          >
            <Text style={[styles.macroEmoji]}>🥩</Text>
            <Text style={[styles.macroValue, { color: colors.text.primary }]}>
              {macroPlan.protein}g
            </Text>
            <Text style={[styles.macroLabel, { color: colors.text.secondary }]}>
              Proteína
            </Text>
            <Text style={[styles.macroHint, { color: colors.brand.primary }]}>
              Alta
            </Text>
          </View>

          <View
            style={[
              styles.macroCard,
              { backgroundColor: colors.background.card },
            ]}
          >
            <Text style={[styles.macroEmoji]}>🥑</Text>
            <Text style={[styles.macroValue, { color: colors.text.primary }]}>
              {macroPlan.fats}g
            </Text>
            <Text style={[styles.macroLabel, { color: colors.text.secondary }]}>
              Grasas
            </Text>
          </View>

          <View
            style={[
              styles.macroCard,
              { backgroundColor: colors.background.card },
            ]}
          >
            <Text style={[styles.macroEmoji]}>🍚</Text>
            <Text style={[styles.macroValue, { color: colors.text.primary }]}>
              {macroPlan.carbs}g
            </Text>
            <Text style={[styles.macroLabel, { color: colors.text.secondary }]}>
              Carbohidratos
            </Text>
          </View>
        </View>

        {/* Summary */}
        <View
          style={[
            styles.summaryCard,
            { backgroundColor: colors.background.card },
          ]}
        >
          <Text variant="body" style={{ color: colors.text.primary }}>
            📊 Resumen
          </Text>
          <View style={styles.summaryRow}>
            <Text style={{ color: colors.text.secondary }}>Peso actual:</Text>
            <Text style={{ color: colors.text.primary, fontWeight: "600" }}>
              {biometrics.weight} kg
            </Text>
          </View>
          {goalData.targetWeight && (
            <View style={styles.summaryRow}>
              <Text style={{ color: colors.text.secondary }}>
                Peso objetivo:
              </Text>
              <Text style={{ color: colors.text.primary, fontWeight: "600" }}>
                {goalData.targetWeight} kg
              </Text>
            </View>
          )}
          <View style={styles.summaryRow}>
            <Text style={{ color: colors.text.secondary }}>
              Proteína por kg:
            </Text>
            <Text style={{ color: colors.text.primary, fontWeight: "600" }}>
              2g/kg (óptimo)
            </Text>
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Button
          title="Atrás"
          variant="outline"
          onPress={handleBack}
          disabled={isPending}
          style={styles.backButton}
        />
        <Button
          title={isPending ? "Guardando..." : "Aceptar Plan"}
          onPress={handleAccept}
          disabled={isPending}
          style={[
            styles.continueButton,
            { backgroundColor: colors.brand.secondary },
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
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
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
  caloriesCard: {
    borderRadius: 16,
    padding: 24,
    alignItems: "center",
    marginBottom: 24,
  },
  caloriesLabel: {
    color: "rgba(255,255,255,0.8)",
    fontSize: 14,
    marginBottom: 4,
  },
  caloriesValue: {
    color: "#FFFFFF",
    fontSize: 48,
    fontWeight: "bold",
  },
  caloriesUnit: {
    color: "rgba(255,255,255,0.8)",
    fontSize: 16,
  },
  macrosGrid: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 24,
  },
  macroCard: {
    flex: 1,
    borderRadius: 12,
    padding: 16,
    alignItems: "center",
  },
  macroEmoji: {
    fontSize: 28,
    marginBottom: 8,
  },
  macroValue: {
    fontSize: 20,
    fontWeight: "bold",
  },
  macroLabel: {
    fontSize: 12,
    marginTop: 4,
  },
  macroHint: {
    fontSize: 11,
    fontWeight: "600",
    marginTop: 4,
  },
  summaryCard: {
    borderRadius: 12,
    padding: 16,
  },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 12,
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
