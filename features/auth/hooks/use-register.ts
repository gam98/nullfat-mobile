import { useMutation } from "@tanstack/react-query";
import Toast from "react-native-toast-message";

import { ApiError } from "@/lib/api";
import { getErrorMessage } from "@/lib/error-messages";
import { useAuthStore } from "@/store/auth-store";

import { register } from "../api/auth-api";
import type { RegisterRequest } from "../types";

export function useRegister() {
  const signIn = useAuthStore((state) => state.signIn);

  return useMutation({
    mutationFn: (data: RegisterRequest) => register(data),
    onSuccess: (response) => {
      signIn(response.accessToken);
    },
    onError: (error) => {
      const message =
        error instanceof ApiError
          ? getErrorMessage(error.code)
          : "Error al registrarse";

      Toast.show({
        type: "error",
        text1: "Error",
        text2: message,
        position: "bottom",
      });
    },
  });
}
