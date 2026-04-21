## Exploration: Bug en detalle de alimento recién creado desde buscador

### Current State
El flujo actual crea alimentos con `POST /foods/custom` y solo invalida queries con key `['foods']`. La lista de búsqueda sí navega al detalle con `foodId`, pero la pantalla de detalle **no consulta por ID**: vuelve a ejecutar `useSearchFoods({ query: undefined, limit: 100 })` y busca el alimento en memoria con `.find((f) => f.id === foodId)`. Si el alimento no está en esos 100 resultados, `food` queda `undefined` y la UI muestra "Cargando alimento..." indefinidamente sin manejo de error/empty state.

### Affected Areas
- `features/meals/hooks/use-food-detail-screen.ts` — causa principal: obtiene alimento desde búsqueda genérica (`limit: 100`) en lugar de `getFoodById`.
- `features/meals/hooks/use-search-foods.ts` — existe `useFoodById`, pero hoy no se usa en detalle.
- `features/meals/components/FoodItem/FoodItem.tsx` — navega correctamente con `foodId` (`/food-detail?foodId=...`).
- `features/meals/hooks/use-create-food.ts` — solo invalidación global; no hidrata cache puntual por ID tras creación.
- `features/meals/api/foods-api.ts` — API ya expone `getFoodById(id)` y `createCustomFood(...)`.
- `features/meals/hooks/use-add-food-screen.ts` — búsqueda usa query/categoría y puede mostrar el nuevo alimento aunque no esté en top 100 del detalle.

### Approaches
1. **Detalle por ID (fuente de verdad)** — usar `useFoodById(foodId)` en `use-food-detail-screen` cuando no está en modo edición.
   - Pros: corrige el bug de raíz; desacopla detalle de la lista de búsqueda; soporta cualquier alimento visible en resultados.
   - Cons: agrega una request dedicada al abrir detalle (si no está en cache).
   - Effort: Low

2. **Hidratación de cache al crear + fallback por ID** — al crear, hacer `setQueryData(['foods', created.id], created)` y mantener fallback con `useFoodById`.
   - Pros: mejor UX (detalle instantáneo para recién creados); reduce probabilidad de estados intermedios.
   - Cons: más complejidad de cache; requiere alinear shape exacta de `Food` entre endpoints.
   - Effort: Medium

### Recommendation
Implementar **Approach 1** inmediatamente (consulta por ID en detalle) y complementar con parte del **Approach 2** (hydrate cache por ID en `onSuccess` de create) como mejora UX. El bug reportado se explica directamente por la dependencia actual del detalle a una búsqueda acotada (`limit: 100`) en lugar del `foodId` de navegación.

### Risks
- Inconsistencia de tipos de `id` backend/frontend (number vs string) puede romper `find`/keys y navegación; conviene normalizar `String(id)` en capa API si aplica.
- Si `searchFoods` y `getFoodById` devuelven shapes distintas (por ejemplo `servingSize` number vs string), pueden aparecer errores sutiles de cálculo/render.
- Hoy no hay estado de error en `FoodDetailScreen` cuando falla carga; el usuario solo ve loading infinito.

### Ready for Proposal
Yes — proponer cambio enfocado en: (1) detalle por ID, (2) manejo explícito loading/error/not-found, (3) opcional hidratación de cache por ID en creación.
