import { router } from "expo-router";

import { useOnboarding } from "./use-onboarding";

export function usePlanScreen() {
  const {
    biometrics,
    goalData,
    macroPlan,
    prevStep,
    complete,
    reset,
  } = useOnboarding();


  const handleBack = () => {
    prevStep();
    router.back();
  };

  const getGoalLabel = () => {
    switch (goalData.goal) {
      case "lose":
        return "Perder Grasa";
      case "maintain":
        return "Mantener Peso";
      case "gain":
        return "Ganar Músculo";
      default:
        return "";
    }
  };

  const goToDashboard = () => {
    complete();
    reset();
    router.replace("/(tabs)/profile" as never);
  }

  return {
    biometrics,
    goalData,
    macroPlan,
    handleBack,
    getGoalLabel,
    goToDashboard,
  };
}
