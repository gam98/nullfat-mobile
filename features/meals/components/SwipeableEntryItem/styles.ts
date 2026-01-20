import { StyleSheet } from "react-native";

import { borderRadius, spacing } from "@/theme";

export const styles = StyleSheet.create({
  container: {
    marginBottom: spacing.sm,
    overflow: "hidden",
    borderRadius: borderRadius.lg,
  },
  itemContent: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: spacing.md,
    borderRadius: borderRadius.lg,
  },
  leftContent: {
    flex: 1,
    marginRight: spacing.sm,
  },
  nameRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: spacing.xxs,
  },
  quantityBadge: {
    paddingHorizontal: spacing.xs,
    paddingVertical: spacing.xxs,
    borderRadius: borderRadius.sm,
    marginRight: spacing.xs,
  },
  macrosRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
  },
  rightActions: {
    flexDirection: "row",
    alignItems: "center",
  },
  actionButton: {
    width: 70,
    height: "100%",
    justifyContent: "center",
    alignItems: "center",
  },
  editButton: {
    backgroundColor: "#3B82F6",
  },
  deleteButton: {
    backgroundColor: "#EF4444",
  },
  actionsContainer: {
    flexDirection: "row",
    height: "100%",
  },
});
