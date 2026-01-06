import { zodResolver } from "@hookform/resolvers/zod";
import { router } from "expo-router";
import { useForm } from "react-hook-form";

import { Goal } from "@/features/onboarding/types";
import { useOnboardingStore } from "@/store/onboarding-store";
import { GoalFormData, goalSchema } from "../schemas";

export function useGoalScreen() {
  const { goalData, setGoalData, nextStep, prevStep, biometrics } =
    useOnboardingStore();

  const {
    control,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<GoalFormData>({
    resolver: zodResolver(goalSchema),
    defaultValues: {
      goal: goalData.goal ?? undefined,
      targetWeight:
        goalData.targetWeight?.toString() ??
        biometrics.weight?.toString() ??
        "",
    },
  });

  const selectedGoal = watch("goal");
  const showTargetWeight = selectedGoal === "lose" || selectedGoal === "gain";

  const onSubmit = (data: GoalFormData) => {
    setGoalData({
      goal: data.goal as Goal,
      targetWeight: data.targetWeight ? parseFloat(data.targetWeight) : null,
    });
    nextStep();
    router.push("/onboarding/plan" as never);
  };

  const handleBack = () => {
    prevStep();
    router.back();
  };

  return {
    control,
    errors,
    selectedGoal,
    showTargetWeight,
    biometrics,
    setValue,
    onSubmit: handleSubmit(onSubmit),
    handleBack,
  };
}
