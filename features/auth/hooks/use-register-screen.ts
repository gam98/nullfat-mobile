import { zodResolver } from "@hookform/resolvers/zod";
import { router } from "expo-router";
import { useForm } from "react-hook-form";

import { ApiError } from "@/lib/api";
import { getErrorMessage } from "@/lib/error-messages";

import { RegisterFormData, registerSchema } from "../schemas";
import { useRegister } from "./use-register";

export function useRegisterScreen() {
  const { mutate: register, isPending, error, reset } = useRegister();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: { name: "", email: "", password: "", confirmPassword: "" },
  });

  const onSubmit = (data: RegisterFormData) => {
    // Extract only the fields needed for API (exclude confirmPassword)
    const { confirmPassword, ...registerData } = data;
    register(registerData);
  };

  const handleSignIn = () => {
    router.back();
  };

  const errorMessage =
    error instanceof ApiError
      ? getErrorMessage(error.code)
      : error?.message || null;

  return {
    control,
    errors,
    isPending,
    errorMessage,
    onSubmit: handleSubmit(onSubmit),
    handleSignIn,
    resetError: reset,
  };
}
