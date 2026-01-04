import { useMutation } from "@tanstack/react-query";

import { ApiError } from "@/lib/api";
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
      if (error instanceof ApiError) {
        console.error("Register failed:", error.status, error.data);
      }
    },
  });
}
