import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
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
  options: {
    marginTop: 8,
  },
  targetSection: {
    marginTop: 24,
  },
  error: {
    fontSize: 12,
    marginTop: 4,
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
