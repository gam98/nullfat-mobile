import { StyleSheet } from "react-native";

import { borderRadius, spacing, typography } from "@/theme";

export const styles = StyleSheet.create({
  container: {
    width: "100%",
    marginBottom: spacing.md,
  },
  label: {
    ...typography.presets.caption,
    fontWeight: typography.weights.medium,
    marginBottom: spacing.xs,
  },
  input: {
    width: "100%",
    paddingVertical: spacing.md - 4,
    paddingHorizontal: spacing.md,
    borderWidth: 1,
    borderRadius: borderRadius.lg,
    fontSize: typography.sizes.md,
  },
  error: {
    ...typography.presets.caption,
    marginTop: spacing.xxs,
  },
  hint: {
    ...typography.presets.caption,
    marginTop: spacing.xxs,
  },
});
