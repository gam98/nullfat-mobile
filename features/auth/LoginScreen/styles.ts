import { StyleSheet } from "react-native";

import { spacing, typography } from "@/theme";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: spacing.gutter,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: "center",
    paddingVertical: spacing.xxl,
  },
  logoContainer: {
    alignItems: "center",
    marginBottom: spacing.xl,
  },
  logo: {
    width: 200,
    height: 200,
    marginBottom: spacing.lg,
  },
  title: {
    ...typography.presets.header,
    textAlign: "center",
  },
  subtitle: {
    ...typography.presets.body,
    textAlign: "center",
    marginTop: spacing.xs,
  },
  form: {
    marginTop: spacing.xl,
    gap: spacing.md,
  },
  forgotPassword: {
    alignSelf: "flex-end",
    marginTop: spacing.xs,
  },
  forgotPasswordText: {
    ...typography.presets.caption,
  },
  submitButton: {
    marginTop: spacing.lg,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: spacing.xl,
    gap: spacing.xs,
  },
  footerText: {
    ...typography.presets.body,
  },
  footerLink: {
    ...typography.presets.body,
    fontWeight: typography.weights.medium,
  },
});
