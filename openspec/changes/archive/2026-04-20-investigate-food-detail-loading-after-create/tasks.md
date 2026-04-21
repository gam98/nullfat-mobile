# Tasks: Fix food detail loading after custom food creation

## Phase 1: Foundation (contratos y datos)

- [x] 1.1 Normalizar `id` a `string` en respuestas de detalle/creación en `features/meals/api/foods-api.ts`.
  - Archivos: `features/meals/api/foods-api.ts`.
  - Criterio: `getFoodById` y `createCustomFood` devuelven `Food` con `id` string consistente.

- [x] 1.2 Ajustar/confirmar contrato de `useFoodById` en `features/meals/hooks/use-search-foods.ts` para uso de detalle por ID.
  - Archivos: `features/meals/hooks/use-search-foods.ts`.
  - Criterio: hook expone query por `foodId` reutilizable por pantalla detalle sin depender de lista limitada.

## Phase 2: Core implementation (hook de pantalla)

- [x] 2.1 Reemplazar resolución por búsqueda limitada con `useFoodById(foodId)` en `features/meals/hooks/use-food-detail-screen.ts`.
  - Archivos: `features/meals/hooks/use-food-detail-screen.ts`.
  - Criterio: detalle no usa `useSearchFoods(limit:100)` como fuente principal en modo detalle.

- [x] 2.2 Introducir `detailState: loading | error | not-found | ready` y reglas de mapeo (`pending`, `404`, error genérico, éxito) en el mismo hook.
  - Archivos: `features/meals/hooks/use-food-detail-screen.ts`.
  - Criterio: toda query settled termina en `ready`, `error` o `not-found` (sin estado ambiguo).

- [x] 2.3 Mantener compatibilidad de modo edición (`isEditMode` + `entry.food`) y exponer `retryLoad` para reintento.
  - Archivos: `features/meals/hooks/use-food-detail-screen.ts`.
  - Criterio: edición sigue operativa y existe handler explícito para reintentar carga por ID.

## Phase 3: UI states + optional cache hydration

- [x] 3.1 Actualizar `features/meals/FoodDetailScreen/FoodDetailScreen.tsx` para render explícito por `detailState`.
  - Archivos: `features/meals/FoodDetailScreen/FoodDetailScreen.tsx`.
  - Criterio: pantalla muestra ramas diferenciadas `loading`, `error`, `not-found`, `ready` con copy en español.

- [x] 3.2 Agregar acciones UI de estado (`Reintentar`, `Volver`) conectadas al view model.
  - Archivos: `features/meals/FoodDetailScreen/FoodDetailScreen.tsx`, `features/meals/hooks/use-food-detail-screen.ts`.
  - Criterio: botón reintenta query y navegación de salida funciona en error/not-found.

- [x] 3.3 (Opcional recomendado) Hidratar cache de detalle por ID al crear alimento con `setQueryData(["foods", created.id], created)`.
  - Archivos: `features/meals/hooks/use-create-food.ts`.
  - Criterio: en `onSuccess`, cache por ID queda poblada antes de invalidación general de foods.

## Phase 4: Manual validation (spec-driven)

- [x] 4.1 Validar flujo create→detail inmediato (scenario: Immediate navigation after create).
  - Archivos: `features/meals/hooks/use-create-food.ts`, `features/meals/FoodDetailScreen/FoodDetailScreen.tsx`.
  - Criterio: nunca queda loading infinito; entra en `ready` con feedback consistente.

- [x] 4.2 Validar detalle por ID fuera del top 100 (scenario: Existing food outside search subset).
  - Archivos: `features/meals/hooks/use-food-detail-screen.ts`, `features/meals/hooks/use-search-foods.ts`.
  - Criterio: abre detalle correcto aunque el alimento no esté en listado limitado.

- [x] 4.3 Validar estados terminales y regresión de edición (`loading/error/not-found/ready`, edit mode).
  - Archivos: `features/meals/hooks/use-food-detail-screen.ts`, `features/meals/FoodDetailScreen/FoodDetailScreen.tsx`.
  - Criterio: cada rama visualiza estado correcto y edit mode no rompe comportamiento previo.

- [x] 4.4 Ejecutar health check post-cambios con React Doctor.
  - Archivos: código React modificado del cambio.
  - Criterio: correr `npx -y react-doctor@latest . --verbose --diff`, corregir errores y rerun sin issues críticos.
