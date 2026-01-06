import { useMutation } from "@tanstack/react-query";
import Toast from "react-native-toast-message";

import { ApiError } from "@/lib/api";
import { getErrorMessage } from "@/lib/error-messages";

import { createProfile } from "../api/profile-api";
import type { CreateProfileRequest } from "../types";

export function useCreateProfile() {
  return useMutation({
    mutationFn: (data: CreateProfileRequest) => createProfile(data),
    onSuccess: () => {
      Toast.show({
        type: "success",
        text1: "¡Perfil creado!",
        text2: "Tu plan nutricional está listo",
        position: "bottom",
      });
    },
    onError: (error) => {
      const message =
        error instanceof ApiError
          ? getErrorMessage(error.code)
          : "Error al crear el perfil";

      Toast.show({
        type: "error",
        text1: "Error",
        text2: message,
        position: "bottom",
      });
    },
  });
}
