# Proposal: Fix food detail loading after custom food creation

## Intent
Resolver el bloqueo infinito de "Cargando alimento..." en `food-detail` cuando el alimento recién creado no aparece en el subconjunto de búsqueda (`limit: 100`).

## Scope

### In Scope
- Cambiar `use-food-detail-screen` para usar `useFoodById(foodId)` como fuente primaria de datos en modo detalle.
- Agregar estados explícitos de `loading/error/not-found` en la experiencia de detalle.
- Hidratar cache por ID al crear alimento (`setQueryData(['foods', created.id], created)`) para mejorar UX inmediata.

### Out of Scope
- Rediseñar todo el flujo de búsqueda/listado de alimentos.
- Cambios de backend o contratos API fuera de normalización mínima de IDs.

## Capabilities

### New Capabilities
- `food-detail-by-id`: El detalle de alimento MUST resolver datos por `foodId` y no depender de un listado parcial.

### Modified Capabilities
- None (no hay capacidades base en `openspec/specs/` todavía).

## Approach
- **Alternativa A (recomendada, esfuerzo Low):** reemplazar dependencia a `useSearchFoods(...limit:100)` por `useFoodById(foodId)` en detalle.
- **Alternativa B (complementaria, esfuerzo Medium):** mantener A y sumar hidratación de cache por ID en create para navegación instantánea.
- **Recomendación:** implementar A + hidratación puntual de B. Corrige causa raíz y mejora UX sin ampliar demasiado el alcance.

## Effort Estimate
- **Overall:** Medium (Low para fix raíz + incremento moderado por manejo de estados y cache).

## Affected Areas

| Area | Impact | Description |
|------|--------|-------------|
| `features/meals/hooks/use-food-detail-screen.ts` | Modified | Cargar alimento por ID y estados de pantalla.
| `features/meals/hooks/use-search-foods.ts` | Modified | Reutilizar/ajustar `useFoodById` según contrato esperado.
| `features/meals/hooks/use-create-food.ts` | Modified | Hydration de cache por ID tras creación.
| `features/meals/api/foods-api.ts` | Modified | Normalización mínima de `id`/shape si hay inconsistencias.

## Risks

| Risk | Likelihood | Mitigation |
|------|------------|------------|
| IDs inconsistentes (`number` vs `string`) | Med | Normalizar en capa API/query keys.
| Diferencias de shape entre `searchFoods` y `getFoodById` | Med | Mapear a tipo `Food` único antes de render.
| Regresiones en estados UI de detalle | Low | Definir ramas explícitas: loading, error, not-found, ready.

## Rollback Plan
Revertir cambios en hooks/API de meals al commit previo; restaurar estrategia actual de detalle basada en búsqueda mientras se mantiene navegación existente.

## Dependencies
- Exploración validada en `openspec/changes/investigate-food-detail-loading-after-create/exploration.md`.
- React Query cache behavior (`invalidateQueries`, `setQueryData`) consistente con keys actuales de foods.

## Success Criteria
- [ ] Abrir detalle de alimento recién creado NUNCA queda en loading infinito.
- [ ] Detalle muestra estado de error/not-found cuando corresponde.
- [ ] Navegación a detalle funciona para alimentos dentro y fuera del top 100 de búsqueda.
- [ ] Creación + navegación inmediata a detalle mantiene UX fluida (sin espera innecesaria).
