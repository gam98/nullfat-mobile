import { Stack } from "expo-router";

import { AddFoodScreen } from "@/features/meals/AddFoodScreen/AddFoodScreen";

export default function AddFoodRoute() {
  return (
    <>
      <Stack.Screen
        options={{
          title: "Agregar Alimento",
          presentation: "modal",
          animation: "slide_from_bottom",
        }}
      />
      <AddFoodScreen />
    </>
  );
}
