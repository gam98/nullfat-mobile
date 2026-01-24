import { StyleSheet } from "react-native";

import { spacing } from "@/theme";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: spacing.lg,
    paddingBottom: 100,
  },
  // Header with greeting
  header: {
    marginBottom: spacing.xl,
  },
  greetingText: {
    marginBottom: 4,
  },
  // Section titles (like Profile)
  section: {
    marginBottom: spacing.lg,
  },
  sectionTitle: {
    marginBottom: spacing.sm,
    marginLeft: 4,
    fontWeight: "600",
    letterSpacing: 0.5,
  },
  // Progress card with border
  progressCard: {
    alignItems: "center",
    justifyContent: "center",
    padding: spacing.xl,
    borderRadius: 16,
    borderWidth: 1,
  },
  // Meals section
  mealsSection: {
    marginTop: spacing.sm,
  },
});