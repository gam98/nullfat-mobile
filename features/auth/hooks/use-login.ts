import { useMutation } from "@tanstack/react-query";

import { ApiError } from "@/lib/api";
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
      if (error instanceof ApiError) {
        console.error("Login failed:", error.status, error.data);
      }
    },
  });
}
