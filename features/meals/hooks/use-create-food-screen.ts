import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "expo-router";
import { useCallback, useState } from "react";
import { useForm } from "react-hook-form";

import { useToast } from "@/hooks/use-toast";

import { createFoodSchema, type CreateFoodFormData } from "../schemas";
import type { Food } from "../types";
import { useCreateFood } from "./use-create-food";

const UNIT_OPTIONS = ["g", "ml", "unidad", "taza", "porción", "cucharada"];

export function useCreateFoodScreen() {
  const router = useRouter();
  const toast = useToast();
  const [selectedUnit, setSelectedUnit] = useState("g");

  const createFoodMutation = useCreateFood();

  const {
    control,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<CreateFoodFormData>({
    resolver: zodResolver(createFoodSchema),
    mode: "onChange",
    defaultValues: {
      name: "",
      brand: "",
      calories: "",
      protein: "",
      carbs: "",
      fat: "",
      servingSize: "100",
      servingUnit: "g",
      category: undefined,
    },
  });

  const onSubmit = useCallback(
    async (data: CreateFoodFormData) => {
      try {
        const foodData: Omit<Food, "id"> = {
          name: data.name,
          brand: data.brand,
          calories: Number(data.calories),
          protein: Number(data.protein),
          carbs: Number(data.carbs),
          fat: Number(data.fat),
          servingSize: data.servingSize,
          servingUnit: selectedUnit,
          category: data.category,
        };
        await createFoodMutation.mutateAsync(foodData);
        toast.success("Alimento creado exitosamente");
        router.back();
      } catch {
        toast.error("Error al crear el alimento");
      }
    },
    [createFoodMutation, router, selectedUnit, toast],
  );

  const handleBack = useCallback(() => {
    router.back();
  }, [router]);

  return {
    control,
    errors,
    isValid,
    selectedUnit,
    isPending: createFoodMutation.isPending,
    unitOptions: UNIT_OPTIONS,
    setSelectedUnit,
    onSubmit: handleSubmit(onSubmit),
    handleBack,
  };
}
