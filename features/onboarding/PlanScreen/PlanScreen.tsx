import { ScrollView, View } from "react-native";

import { Button, StepIndicator, Text } from "@/components/ui";
import { useAppTheme } from "@/hooks/use-app-theme";

import { usePlanScreen } from "../hooks/use-plan-screen";
import { styles } from "./styles";

export default function PlanScreen() {
  const colors = useAppTheme();
  const {
    biometrics,
    goalData,
    macroPlan,
    isPending,
    handleAccept,
    handleBack,
    getGoalLabel,
  } = usePlanScreen();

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
