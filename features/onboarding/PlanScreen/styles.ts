import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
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
    paddingVertical: 16,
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
