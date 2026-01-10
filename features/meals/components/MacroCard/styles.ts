import { StyleSheet } from "react-native";

import { borderRadius, spacing } from "@/theme";

export const styles = StyleSheet.create({
  container: {
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: spacing.md,
  },
  macrosContainer: {
    gap: spacing.sm,
  },
  macroRow: {
    gap: spacing.xs,
  },
  macroLabel: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  macroName: {
    fontWeight: "600",
  },
  macroPercentage: {
    fontWeight: "600",
  },
  progressContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
  },
  progressBarBg: {
    flex: 1,
    height: 8,
    backgroundColor: "#E5E7EB",
    borderRadius: 4,
    overflow: "hidden",
  },
  progressBarFill: {
    height: "100%",
    borderRadius: 4,
  },
  macroValue: {
    width: 70,
    textAlign: "right",
    fontSize: 11,
  },
});