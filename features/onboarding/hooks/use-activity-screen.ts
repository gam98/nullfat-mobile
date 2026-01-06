import { router } from "expo-router";

import { ActivityLevel } from "@/features/onboarding/types";
import { useOnboardingStore } from "@/store/onboarding-store";

export function useActivityScreen() {
  const { activityLevel, setActivityLevel, nextStep, prevStep } =
    useOnboardingStore();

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
