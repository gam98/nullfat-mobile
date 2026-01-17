import { Stack } from "expo-router";

import { CreateFoodScreen } from "@/features/meals/CreateFoodScreen/CreateFoodScreen";

export default function CreateFoodRoute() {
  return (
    <>
      <Stack.Screen
        options={{
          title: "Crear Alimento",
          presentation: "modal",
          animation: "slide_from_bottom",
        }}
      />
      <CreateFoodScreen />
    </>
  );
}
