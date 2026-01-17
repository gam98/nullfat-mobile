import { Stack } from "expo-router";

import { FoodDetailScreen } from "@/features/meals/FoodDetailScreen/FoodDetailScreen";

export default function FoodDetailRoute() {
  return (
    <>
      <Stack.Screen
        options={{
          title: "Detalle de Alimento",
          presentation: "modal",
          animation: "slide_from_bottom",
        }}
      />
      <FoodDetailScreen />
    </>
  );
}
