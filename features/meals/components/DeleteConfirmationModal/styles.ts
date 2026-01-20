import { StyleSheet } from "react-native";

import { borderRadius, spacing } from "@/theme";

export const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "center",
    alignItems: "center",
    padding: spacing.gutter,
  },
  container: {
    width: "100%",
    maxWidth: 340,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    alignItems: "center",
  },
  iconContainer: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: "#FEE2E2",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: spacing.md,
  },
  title: {
    marginBottom: spacing.sm,
    textAlign: "center",
  },
  message: {
    textAlign: "center",
    marginBottom: spacing.xs,
  },
  foodName: {
    textAlign: "center",
    marginBottom: spacing.lg,
    fontWeight: "600",
  },
  buttonContainer: {
    flexDirection: "row",
    gap: spacing.sm,
    width: "100%",
  },
  button: {
    flex: 1,
    paddingVertical: spacing.md,
    borderRadius: borderRadius.md,
    alignItems: "center",
  },
  cancelButton: {
    borderWidth: 1,
  },
  deleteButton: {
    backgroundColor: "#EF4444",
  },
});
