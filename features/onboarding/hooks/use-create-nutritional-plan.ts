import { useMutation } from "@tanstack/react-query";
import Toast from "react-native-toast-message";

import { ApiError } from "@/lib/api";
import { getErrorMessage } from "@/lib/error-messages";

import { createNutritionalPlan } from "../api/nutritional-plan-api";
import type { CreateNutritionalPlanRequest } from "../types";

export function useCreateNutritionalPlan() {
  return useMutation({
    mutationFn: (data: CreateNutritionalPlanRequest) => createNutritionalPlan(data),
    onSuccess: () => {
      Toast.show({
        type: "success",
        text1: "Plan Nutricional creado!",
        text2: "Vamos a ayudarte a alcanzar tus objetivos",
        position: "bottom",
      });
    },
    onError: (error) => {
      console.log("Error creating nutritional plan:", error);
      const message =
        error instanceof ApiError
          ? getErrorMessage(error.code)
          : "Error al crear el plan nutricional";

      Toast.show({
        type: "error",
        text1: "Error",
        text2: message,
        position: "bottom",
      });
    },
  });
}
