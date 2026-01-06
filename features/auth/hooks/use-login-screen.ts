import { zodResolver } from "@hookform/resolvers/zod";
import { router } from "expo-router";
import { useForm } from "react-hook-form";

import { LoginFormData, loginSchema } from "../schemas";
import { useLogin } from "./use-login";

export function useLoginScreen() {
  const { mutate: login, isPending, error, reset } = useLogin();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  const onSubmit = (data: LoginFormData) => {
    login(data);
  };

  const handleForgotPassword = () => {
    // TODO: Navigate to forgot password screen
    console.log("Forgot password");
  };

  const handleSignUp = () => {
    router.push("/sign-up");
  };

  return {
    control,
    errors,
    isPending,
    onSubmit: handleSubmit(onSubmit),
    handleForgotPassword,
    handleSignUp,
  };
}
