import { zodResolver } from "@hookform/resolvers/zod";
import { router } from "expo-router";
import { useForm } from "react-hook-form";

import { useOnboardingStore } from "@/store/onboarding-store";
import { GoalFormData, goalSchema } from "../schemas";
import { useCreateNutritionalPlan } from "./use-create-nutritional-plan";

export function useGoalScreen() {
  const { goalData, setGoalData, nextStep, prevStep, setMacroPlan, biometrics, activityLevel } =
    useOnboardingStore();

  const { mutate: createNutritionalPlan, isPending} = useCreateNutritionalPlan();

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
      targetWeight: goalData.targetWeight?.toString() ?? "",
    },
  });

  const selectedGoal = watch("goal");
  const showTargetWeight = selectedGoal === "lose" || selectedGoal === "gain";

  const onSubmit = (data: GoalFormData) => {
    setGoalData({
      goal: data.goal,
      targetWeight: parseFloat(data.targetWeight),
    });

    createNutritionalPlan({
      sex: biometrics.sex!,
      age: biometrics.age!,
      height: biometrics.height!,
      weight: biometrics.weight!,
      goal: data.goal,
      activityLevel: activityLevel!,
      targetWeight: parseFloat(data.targetWeight),
    },
    {
      onSuccess: ( data ) => {
        setMacroPlan({
          calories: data.calories,
          protein: data.protein,
          fats: data.fats,
          carbs: data.carbs,
        });
        nextStep();
        router.push("/onboarding/plan" as never);
      },
    })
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
    isPending,
  };
}
