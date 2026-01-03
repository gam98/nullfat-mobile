import { z } from "zod";

// ===========================================
// Common validation messages (Spanish)
// ===========================================
export const validationMessages = {
  required: "Este campo es requerido",
  email: "Ingresa un email válido",
  minLength: (min: number) => `Mínimo ${min} caracteres`,
  maxLength: (max: number) => `Máximo ${max} caracteres`,
  numeric: "Solo se permiten números",
  positiveNumber: "Debe ser un número positivo",
  url: "Ingresa una URL válida",
  passwordMismatch: "Las contraseñas no coinciden",
};

// ===========================================
// Common Zod schemas (reusable) - Zod v4 compatible
// ===========================================

/** Email validation */
export const emailSchema = z
  .string({ error: validationMessages.required })
  .min(1, validationMessages.required)
  .email(validationMessages.email);

/** Password validation (8+ chars) */
export const passwordSchema = z
  .string({ error: validationMessages.required })
  .min(8, validationMessages.minLength(8));

/** Required string */
export const requiredString = z
  .string({ error: validationMessages.required })
  .min(1, validationMessages.required);

/** Optional string that transforms empty to undefined */
export const optionalString = z
  .string()
  .optional()
  .transform((val) => (val === "" ? undefined : val));

/** Positive number */
export const positiveNumber = z
  .number({ error: validationMessages.required })
  .positive(validationMessages.positiveNumber);

/** Numeric string (for inputs that should only contain numbers) */
export const numericString = z
  .string()
  .regex(/^\d+$/, validationMessages.numeric);

// ===========================================
// Example: Login Schema
// ===========================================
export const loginSchema = z.object({
  email: emailSchema,
  password: passwordSchema,
});

export type LoginFormData = z.infer<typeof loginSchema>;

// ===========================================
// Example: Register Schema
// ===========================================
export const registerSchema = z
  .object({
    name: requiredString,
    email: emailSchema,
    password: passwordSchema,
    confirmPassword: z.string({ error: validationMessages.required }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: validationMessages.passwordMismatch,
    path: ["confirmPassword"],
  });

export type RegisterFormData = z.infer<typeof registerSchema>;
