import { useMutation } from "@tanstack/react-query";
import Toast from "react-native-toast-message";

import { ApiError } from "@/lib/api";
import { getErrorMessage } from "@/lib/error-messages";
import { useAuthStore } from "@/store/auth-store";

import { login } from "../api/auth-api";
import type { LoginRequest } from "../types";

export function useLogin() {
  const signIn = useAuthStore((state) => state.signIn);

  return useMutation({
    mutationFn: (data: LoginRequest) => login(data),
    onSuccess: (response) => {
      signIn(response.accessToken);
    },
    onError: (error) => {
      const message =
        error instanceof ApiError
          ? getErrorMessage(error.code)
          : "Error al iniciar sesión";

      Toast.show({
        type: "error",
        text1: "Error",
        text2: message,
        position: "bottom",
      });
    },
  });
}
