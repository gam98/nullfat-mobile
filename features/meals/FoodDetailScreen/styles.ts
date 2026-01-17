import { StyleSheet } from "react-native";

import { spacing } from "@/theme";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  content: {
    padding: spacing.lg,
  },
  header: {
    alignItems: "center",
    marginBottom: spacing.xl,
  },
  quantitySection: {
    marginBottom: spacing.xl,
  },
  quantityRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
  },
  quantityInputContainer: {
    flex: 1,
  },
  quantityInput: {
    fontSize: 24,
    fontWeight: "600",
    textAlign: "center",
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    borderRadius: 12,
    borderWidth: 1,
  },
  unitText: {
    fontSize: 20,
    fontWeight: "500",
  },
  baseText: {
    textAlign: "center",
    marginTop: spacing.sm,
  },
  nutrientsSection: {
    marginBottom: spacing.xl,
  },
  nutrientsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.sm,
    marginTop: spacing.md,
  },
  nutrientCard: {
    flex: 1,
    minWidth: "45%",
    padding: spacing.md,
    borderRadius: 12,
    alignItems: "center",
  },
  nutrientValue: {
    fontSize: 24,
    fontWeight: "700",
  },
  mealSection: {
    marginBottom: spacing.xl,
  },
  mealOptions: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.sm,
    marginTop: spacing.md,
  },
  mealChip: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: 20,
    borderWidth: 1,
  },
  customMealInput: {
    marginTop: spacing.md,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: 12,
    borderWidth: 1,
  },
  buttonContainer: {
    marginTop: spacing.lg,
  },
});
