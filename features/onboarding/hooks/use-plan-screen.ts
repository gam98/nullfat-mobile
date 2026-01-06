import { router } from "expo-router";
import { useEffect } from "react";

import { calculateMacros } from "@/lib/nutrition-calculator";

import { useCreateProfile } from "./use-create-profile";
import { useOnboarding } from "./use-onboarding";

export function usePlanScreen() {
  const {
    biometrics,
    activityLevel,
    goalData,
    macroPlan,
    setMacroPlan,
    complete,
    reset,
    prevStep,
  } = useOnboarding();

  const { mutate: createProfile, isPending } = useCreateProfile();

  // Calculate macros when screen loads
  useEffect(() => {
    if (
      biometrics.sex &&
      biometrics.age &&
      biometrics.height &&
      biometrics.weight &&
      activityLevel &&
      goalData.goal
    ) {
      const result = calculateMacros({
        sex: biometrics.sex,
        age: biometrics.age,
        height: biometrics.height,
        weight: biometrics.weight,
        activityLevel,
        goal: goalData.goal,
        targetWeight: goalData.targetWeight ?? undefined,
      });

      setMacroPlan({
        calories: result.calories,
        protein: result.protein,
        fats: result.fats,
        carbs: result.carbs,
      });
    }
  }, [biometrics, activityLevel, goalData, setMacroPlan]);

  const handleAccept = () => {
    if (
      !biometrics.sex ||
      !biometrics.age ||
      !biometrics.height ||
      !biometrics.weight ||
      !activityLevel ||
      !goalData.goal ||
      !macroPlan
    ) {
      return;
    }

    createProfile(
      {
        biometrics: {
          sex: biometrics.sex,
          age: biometrics.age,
          height: biometrics.height,
          weight: biometrics.weight,
        },
        activityLevel,
        goalData: {
          goal: goalData.goal,
          targetWeight: goalData.targetWeight,
        },
        macroPlan,
      },
      {
        onSuccess: () => {
          complete();
          reset();
          router.replace("/(tabs)/profile" as never);
        },
      }
    );
  };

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

  return {
    biometrics,
    goalData,
    macroPlan,
    isPending,
    handleAccept,
    handleBack,
    getGoalLabel,
  };
}
