# Design: Fix food detail loading after custom food creation

## Technical Approach

Mover la resolución de detalle desde búsqueda limitada (`useSearchFoods(limit:100)`) a consulta dedicada por ID (`useFoodById(foodId)`), manteniendo modo edición basado en `entry.food`. El hook `useFoodDetailScreen` expondrá un estado de vista explícito (`loading | error | not-found | ready`) para que la pantalla no infiera estado por `food === undefined`. Además, al crear un alimento se hidratará cache por ID para navegación inmediata al detalle.

## Architecture Decisions

| Decision | Options | Tradeoff | Choice |
|---|---|---|---|
| Fuente de verdad del detalle | A) Buscar en lista limitada, B) Query por ID | A falla fuera del subset; B agrega una query específica pero elimina dependencia frágil | **B** |
| Estados de UI de detalle | A) Derivar sólo desde `food`, B) Estado explícito de vista | A produce loading infinito ambiguo; B agrega ramas pero garantiza estado terminal | **B** |
| Not-found | A) Tratar 404 como error genérico, B) mapear 404 a `not-found` | A no cumple spec UX; B requiere inspeccionar `ApiError.status` | **B** |
| Post-create UX | A) Sólo invalidate queries, B) invalidate + `setQueryData(["foods", id], created)` | A puede mostrar espera innecesaria; B mejora inmediatez con bajo costo | **B** |

## Data Flow

### Sequence 1: Create → Detail

```text
User -> CreateFoodScreen: submit form
CreateFoodScreen -> useCreateFood: mutateAsync(foodData)
useCreateFood -> foodsApi.createCustomFood: POST /foods/custom
foodsApi.createCustomFood --> useCreateFood: createdFood
useCreateFood -> ReactQuery: setQueryData(["foods", created.id], created)
useCreateFood -> ReactQuery: invalidateQueries(["foods"])
CreateFoodScreen -> Router: back
```

### Sequence 2: Food detail load

```text
User -> FoodItem: tap
FoodItem -> Router: /food-detail?foodId=...
FoodDetailScreen -> useFoodDetailScreen: read params
useFoodDetailScreen -> useFoodById(foodId): query
useFoodById -> foodsApi.getFoodById: GET /foods/:id
alt success
  useFoodDetailScreen: state=ready, food=data
else 404
  useFoodDetailScreen: state=not-found
else network/5xx
  useFoodDetailScreen: state=error
end
FoodDetailScreen: render explicit state branch
```

## File Changes

| File | Action | Description |
|------|--------|-------------|
| `features/meals/hooks/use-food-detail-screen.ts` | Modify | Reemplazar búsqueda por ID, introducir `detailState`, mapear 404 a `not-found`, exponer flags/handlers de retry. Mantener rama `isEditMode` con `entry.food`. |
| `features/meals/FoodDetailScreen/FoodDetailScreen.tsx` | Modify | Render condicional por estado explícito (`loading/error/not-found/ready`) con copy en español y acciones (`Reintentar`, `Volver`). |
| `features/meals/hooks/use-create-food.ts` | Modify | En `onSuccess(created)` hidratar cache de detalle `setQueryData(["foods", created.id], created)` y luego invalidar `['foods']`. |
| `features/meals/api/foods-api.ts` | Modify (mínimo) | Asegurar consistencia de `id` como string en `getFoodById`/`createCustomFood` (normalización local si backend varía). |
| `features/meals/hooks/use-search-foods.ts` | Optional modify | Sin cambios de contrato; sólo documentar que `useFoodById` es fuente de detalle. |

## Interfaces / Contracts

```ts
type FoodDetailViewState = "loading" | "error" | "not-found" | "ready";

interface FoodDetailScreenVM {
  food: Food | undefined;
  detailState: FoodDetailViewState;
  canSubmit: boolean; // isValid && detailState === "ready"
  retryLoad: () => void;
}
```

Regla de mapeo de estado:
- `isEditMode && entry` => `ready`.
- Si query pending/fetching => `loading`.
- Si `ApiError.status === 404` => `not-found`.
- Si otro error => `error`.
- Si éxito con entidad => `ready`.

## Testing Strategy

| Layer | What to Test | Approach |
|-------|-------------|----------|
| Unit (manual sin runner) | Lógica de estado terminal en hook (`loading/error/not-found/ready`) | Casos controlados con datos mockeados en revisión de código + checklist de escenarios spec. |
| Integration (manual) | Create custom food + navegación inmediata + detalle | Flujo real en app: crear, volver, abrir detalle; validar que no hay loading infinito. |
| Regression (manual) | Edit mode con `entryId` y detalle de food existente fuera top 100 | Abrir edición desde log y abrir detalle por ID no presente en búsqueda; verificar render correcto. |

## Migration / Rollout

No migration required. Cambio interno de frontend sin flags. Rollout directo con validación manual de flujos críticos de meals.

## Open Questions

- [ ] ¿El backend devuelve 404 consistente para `foodId` inexistente en todos los entornos?
- [ ] ¿Necesitamos invalidar sólo `['foods','search']`/`['foods','popular']` en lugar de `['foods']` para menor costo?
