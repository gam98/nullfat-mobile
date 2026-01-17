import { z } from "zod";

const messages = {
  required: "Este campo es requerido",
  invalidNumber: "Ingresa un número válido",
  minAge: "Mínimo 14 años",
  maxAge: "Máximo 100 años",
  minHeight: "Mínimo 1.0m",
  maxHeight: "Máximo 2.5m",
  minWeight: "Mínimo 30kg",
  maxWeight: "Máximo 300kg",
};

export const biometricsSchema = z.object({
  sex: z.enum(["male", "female"], { message: "Selecciona tu sexo" }),
  age: z
    .string()
    .min(1, messages.required)
    .refine((val) => !isNaN(parseInt(val, 10)), messages.invalidNumber)
    .refine((val) => parseInt(val, 10) >= 14, messages.minAge)
    .refine((val) => parseInt(val, 10) <= 100, messages.maxAge),
  height: z
    .string()
    .min(1, messages.required)
    .refine((val) => !isNaN(parseFloat(val)), messages.invalidNumber)
    .refine((val) => parseFloat(val) >= 1.0, messages.minHeight)
    .refine((val) => parseFloat(val) <= 2.5, messages.maxHeight),
  weight: z
    .string()
    .min(1, messages.required)
    .refine((val) => !isNaN(parseFloat(val)), messages.invalidNumber)
    .refine((val) => parseFloat(val) >= 30, messages.minWeight)
    .refine((val) => parseFloat(val) <= 300, messages.maxWeight),
});

export type BiometricsFormData = z.infer<typeof biometricsSchema>;

export const goalSchema = z.object({
  goal: z.enum(["lose", "maintain", "gain"], {
    message: "Selecciona un objetivo",
  }),
  targetWeight: z
  .string()
  .min(1, messages.required)
  .refine((val) => !isNaN(parseFloat(val)), messages.invalidNumber)
  .refine((val) => parseFloat(val) >= 30, messages.minWeight)
  .refine((val) => parseFloat(val) <= 300, messages.maxWeight),
});

export type GoalFormData = z.infer<typeof goalSchema>;