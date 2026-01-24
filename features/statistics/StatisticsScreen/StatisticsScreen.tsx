import { Ionicons } from "@expo/vector-icons";
import { ActivityIndicator, Pressable, ScrollView, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { Text } from "@/components/ui";
import { useAppTheme } from "@/hooks/use-app-theme";

import { useStatisticsScreen } from "../hooks/use-statistics-screen";
import { styles } from "./styles";

export function StatisticsScreen() {
  const colors = useAppTheme();
  const {
    selectedPeriod,
    summaryData,
    periodOptions,
    isPending,
    handlePeriodChange,
    getPeriodLabel,
  } = useStatisticsScreen();

  if (isPending) {
    return (
      <SafeAreaView
        style={[
          styles.container,
          {
            backgroundColor: colors.background.main,
            justifyContent: "center",
            alignItems: "center",
          },
        ]}
        edges={["top"]}
      >
        <ActivityIndicator size="large" color={colors.brand.primary} />
        <Text
          variant="body"
          style={{ color: colors.text.secondary, marginTop: 16 }}
        >
          Cargando progreso...
        </Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.background.main }]}
      edges={["top"]}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text
            variant="heading"
            style={[styles.title, { color: colors.text.primary }]}
          >
            Tu Progreso
          </Text>
          <Text variant="body" style={{ color: colors.text.secondary }}>
            {getPeriodLabel(selectedPeriod)}
          </Text>
        </View>

        <View style={styles.periodSelector}>
          {periodOptions.map((option) => (
            <Pressable
              key={option.key}
              onPress={() => handlePeriodChange(option.key)}
              style={[
                styles.periodButton,
                {
                  backgroundColor:
                    selectedPeriod === option.key
                      ? colors.brand.primary
                      : colors.background.card,
                  borderColor:
                    selectedPeriod === option.key
                      ? colors.brand.primary
                      : colors.border,
                },
              ]}
            >
              <Text
                variant="body"
                style={{
                  color:
                    selectedPeriod === option.key
                      ? colors.text.inverted
                      : colors.text.primary,
                  fontWeight: selectedPeriod === option.key ? "600" : "400",
                }}
              >
                {option.label}
              </Text>
            </Pressable>
          ))}
        </View>

        {/* Calories Summary Card */}
        <View
          style={[
            styles.summaryCard,
            {
              backgroundColor: colors.background.card,
              borderColor: colors.border,
            },
          ]}
        >
          <Text
            variant="subheading"
            style={[styles.summaryTitle, { color: colors.text.primary }]}
          >
            Resumen de Calorías
          </Text>
          <View style={styles.summaryRow}>
            <View style={styles.summaryItem}>
              <Ionicons
                name="flame-outline"
                size={24}
                color={colors.brand.secondary}
              />
              <Text
                variant="heading"
                style={[styles.summaryValue, { color: colors.text.primary }]}
              >
                {summaryData.calories.consumed.toLocaleString()}
              </Text>
              <Text
                variant="caption"
                style={[styles.summaryLabel, { color: colors.text.secondary }]}
              >
                Consumidas
              </Text>
            </View>
            <View style={styles.summaryItem}>
              <Ionicons
                name="flag-outline"
                size={24}
                color={colors.brand.primary}
              />
              <Text
                variant="heading"
                style={[styles.summaryValue, { color: colors.text.primary }]}
              >
                {summaryData.calories.target.toLocaleString()}
              </Text>
              <Text
                variant="caption"
                style={[styles.summaryLabel, { color: colors.text.secondary }]}
              >
                Objetivo
              </Text>
            </View>
            <View style={styles.summaryItem}>
              <Ionicons
                name="analytics-outline"
                size={24}
                color={colors.status.success}
              />
              <Text
                variant="heading"
                style={[styles.summaryValue, { color: colors.text.primary }]}
              >
                {summaryData.calories.average.toLocaleString()}
              </Text>
              <Text
                variant="caption"
                style={[styles.summaryLabel, { color: colors.text.secondary }]}
              >
                Promedio/día
              </Text>
            </View>
          </View>
        </View>

        {/* Chart Placeholder */}
        <View
          style={[
            styles.chartPlaceholder,
            {
              backgroundColor: colors.background.card,
              borderColor: colors.border,
            },
          ]}
        >
          <View style={styles.chartIcon}>
            <Ionicons
              name="bar-chart-outline"
              size={48}
              color={colors.brand.primary + "60"}
            />
          </View>
          <Text
            variant="subheading"
            style={{ color: colors.text.primary, textAlign: "center" }}
          >
            Gráfico de Progreso
          </Text>
          <Text
            variant="caption"
            style={{
              color: colors.text.secondary,
              textAlign: "center",
              marginTop: 8,
            }}
          >
            Próximamente: visualización de tu progreso con gráficos interactivos
          </Text>
        </View>

        {/* Macros Progress Card */}
        <View
          style={[
            styles.macrosCard,
            {
              backgroundColor: colors.background.card,
              borderColor: colors.border,
            },
          ]}
        >
          <Text
            variant="subheading"
            style={[styles.summaryTitle, { color: colors.text.primary }]}
          >
            Macronutrientes
          </Text>

          {/* Protein */}
          <View style={styles.macroRow}>
            <View style={styles.macroHeader}>
              <Text variant="body" style={{ color: colors.text.primary }}>
                🥩 Proteína
              </Text>
              <Text variant="caption" style={{ color: colors.text.secondary }}>
                {summaryData.macros.protein.consumed}g / {summaryData.macros.protein.target}g
              </Text>
            </View>
            <View
              style={[
                styles.macroBar,
                { backgroundColor: colors.brand.primary + "20" },
              ]}
            >
              <View
                style={[
                  styles.macroProgress,
                  {
                    backgroundColor: colors.brand.primary,
                    width: `${summaryData.macros.protein.percentage}%`,
                  },
                ]}
              />
            </View>
          </View>

          {/* Carbs */}
          <View style={styles.macroRow}>
            <View style={styles.macroHeader}>
              <Text variant="body" style={{ color: colors.text.primary }}>
                🍞 Carbohidratos
              </Text>
              <Text variant="caption" style={{ color: colors.text.secondary }}>
                {summaryData.macros.carbs.consumed}g / {summaryData.macros.carbs.target}g
              </Text>
            </View>
            <View
              style={[
                styles.macroBar,
                { backgroundColor: colors.brand.secondary + "20" },
              ]}
            >
              <View
                style={[
                  styles.macroProgress,
                  {
                    backgroundColor: colors.brand.secondary,
                    width: `${summaryData.macros.carbs.percentage}%`,
                  },
                ]}
              />
            </View>
          </View>

          {/* Fats */}
          <View style={styles.macroRow}>
            <View style={styles.macroHeader}>
              <Text variant="body" style={{ color: colors.text.primary }}>
                🥑 Grasas
              </Text>
              <Text variant="caption" style={{ color: colors.text.secondary }}>
                {summaryData.macros.fats.consumed}g / {summaryData.macros.fats.target}g
              </Text>
            </View>
            <View
              style={[
                styles.macroBar,
                { backgroundColor: colors.status.success + "20" },
              ]}
            >
              <View
                style={[
                  styles.macroProgress,
                  {
                    backgroundColor: colors.status.success,
                    width: `${summaryData.macros.fats.percentage}%`,
                  },
                ]}
              />
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
