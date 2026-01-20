import { useMutation, useQueryClient } from "@tanstack/react-query";
import Toast from "react-native-toast-message";

import { ApiError } from "@/lib/api";
import { getErrorMessage } from "@/lib/error-messages";

import { CreateMealEntryRequest, dailyLogApi } from "../api/daily-log-api";

export function useAddMealEntry() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateMealEntryRequest) => dailyLogApi.createEntry(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["daily-log", "today"] });
    },
    onError: (error) => {
      const message =
        error instanceof ApiError
          ? getErrorMessage(error.code)
          : "Error al agregar comida";

      Toast.show({
        type: "error",
        text1: "Error",
        text2: message,
        position: "bottom",
      });
    },
  });
}
