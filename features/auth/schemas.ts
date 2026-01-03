import { z } from "zod";

const messages = {
  required: "Este campo es requerido",
  email: "Ingresa un email válido",
  minPassword: "Mínimo 8 caracteres",
  passwordMismatch: "Las contraseñas no coinciden",
};

export const loginSchema = z.object({
  email: z.email(messages.email).min(1, messages.required),
  password: z.string().min(1, messages.required),
});

export type LoginFormData = z.infer<typeof loginSchema>;

export const registerSchema = z
  .object({
    name: z.string().min(1, messages.required),
    email: z.email(messages.email).min(1, messages.required),
    password: z.string().min(8, messages.minPassword),
    confirmPassword: z.string().min(1, messages.required),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: messages.passwordMismatch,
    path: ["confirmPassword"],
  });

export type RegisterFormData = z.infer<typeof registerSchema>;
