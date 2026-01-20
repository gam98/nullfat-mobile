import { z } from "zod";

export const createFoodSchema = z.object({
  name: z
    .string()
    .min(1, "El nombre es requerido")
    .max(100, "El nombre es muy largo"),
  brand: z.string().optional(),
  calories: z
    .string()
    .min(1, "Las calorías son requeridas")
    .refine((val) => !isNaN(Number(val)) && Number(val) >= 0, {
      message: "Ingresa un valor válido",
    }),
  protein: z
    .string()
    .min(1, "La proteína es requerida")
    .refine((val) => !isNaN(Number(val)) && Number(val) >= 0, {
      message: "Ingresa un valor válido",
    }),
  carbs: z
    .string()
    .min(1, "Los carbohidratos son requeridos")
    .refine((val) => !isNaN(Number(val)) && Number(val) >= 0, {
      message: "Ingresa un valor válido",
    }),
  fat: z
    .string()
    .min(1, "Las grasas son requeridas")
    .refine((val) => !isNaN(Number(val)) && Number(val) >= 0, {
      message: "Ingresa un valor válido",
    }),
  servingSize: z
    .string()
    .min(1, "El tamaño de porción es requerido")
    .max(50, "El tamaño de porción es muy largo"),
  servingUnit: z
    .string()
    .min(1, "La unidad es requerida")
    .max(20, "La unidad es muy larga"),
  category: z.string().optional(),
});

export type CreateFoodFormData = z.infer<typeof createFoodSchema>;

// Schema for adding/editing a food entry
export const foodEntrySchema = z.object({
  quantity: z
    .string()
    .min(1, "La cantidad es requerida")
    .refine((val) => !isNaN(Number(val)) && Number(val) > 0, {
      message: "Ingresa una cantidad válida mayor a 0",
    }),
  mealType: z.string().min(1, "Selecciona un tipo de comida"),
});

export type FoodEntryFormData = z.infer<typeof foodEntrySchema>;
