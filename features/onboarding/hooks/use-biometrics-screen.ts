import { zodResolver } from "@hookform/resolvers/zod";
import { router } from "expo-router";
import { useForm } from "react-hook-form";

import { Sex } from "@/features/onboarding/types";
import { useOnboardingStore } from "@/store/onboarding-store";
import { BiometricsFormData, biometricsSchema } from "../schemas";

export function useBiometricsScreen() {
  const { biometrics, setBiometrics, nextStep } = useOnboardingStore();

  const {
    control,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<BiometricsFormData>({
    resolver: zodResolver(biometricsSchema),
    defaultValues: {
      sex: biometrics.sex ?? undefined,
      age: biometrics.age?.toString() ?? "",
      height: biometrics.height?.toString() ?? "",
      weight: biometrics.weight?.toString() ?? "",
    },
  });

  const selectedSex = watch("sex");

  const onSubmit = (data: BiometricsFormData) => {
    setBiometrics({
      sex: data.sex as Sex,
      age: parseInt(data.age, 10),
      height: parseFloat(data.height),
      weight: parseFloat(data.weight),
    });
    nextStep();
    router.push("/onboarding/activity" as never);
  };

  return {
    control,
    errors,
    selectedSex,
    setValue,
    onSubmit: handleSubmit(onSubmit),
  };
}
