import { router } from "expo-router";

import { ActivityLevel, useOnboarding } from "@/features/onboarding";

export function useActivityScreen() {
  const { activityLevel, setActivityLevel, nextStep, prevStep } =
    useOnboarding();

  const handleSelect = (level: ActivityLevel) => {
    setActivityLevel(level);
  };

  const handleContinue = () => {
    if (!activityLevel) return;
    nextStep();
    router.push("/onboarding/goal" as never);
  };

  const handleBack = () => {
    prevStep();
    router.back();
  };

  return {
    activityLevel,
    handleSelect,
    handleContinue,
    handleBack,
  };
}
