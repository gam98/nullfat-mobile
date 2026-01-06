import { StyleSheet } from "react-native";

import { borderRadius, spacing, typography } from "@/theme";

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
  errorBanner: {
    padding: spacing.md,
    borderRadius: borderRadius.md,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: spacing.md,
  },
  errorBannerText: {
    ...typography.presets.caption,
    flex: 1,
    marginLeft: spacing.sm,
  },
});
