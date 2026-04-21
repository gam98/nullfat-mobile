# food-detail-by-id Specification

## Purpose

Garantizar que la pantalla de detalle de alimento resuelva datos por `foodId` de forma confiable, con estados de UI explícitos y sin quedarse en loading infinito para alimentos recién creados.

## Requirements

### Requirement: Food detail SHALL resolve by identifier

El sistema SHALL obtener el detalle usando el identificador de alimento provisto por la ruta, sin depender de que el alimento exista en un listado parcial de búsqueda.

#### Scenario: Happy path for newly created food

- GIVEN un alimento recién creado con `foodId` válido
- WHEN la app navega a la pantalla de detalle
- THEN el sistema resuelve el alimento por ID y muestra el estado ready
- AND no requiere que el alimento esté en el top limitado de búsqueda

#### Scenario: Existing food outside search subset

- GIVEN un alimento existente que no aparece en resultados de búsqueda limitados
- WHEN el usuario abre su detalle por `foodId`
- THEN el detalle se muestra correctamente usando consulta por ID

### Requirement: Detail screen MUST expose explicit UI states

El sistema MUST representar estados explícitos de `loading`, `error`, `not-found` y `ready` para la experiencia de detalle.

#### Scenario: Loading state while detail query is pending

- GIVEN una consulta por ID en curso
- WHEN la pantalla de detalle se renderiza
- THEN la UI muestra estado loading explícito
- AND no renderiza datos incompletos como estado final

#### Scenario: Error state when request fails

- GIVEN una falla de red o error no recuperable en consulta por ID
- WHEN la consulta finaliza con error
- THEN la UI muestra estado error explícito

#### Scenario: Not-found state for unknown identifier

- GIVEN un `foodId` inexistente o eliminado
- WHEN la consulta por ID responde sin entidad
- THEN la UI muestra estado not-found explícito

### Requirement: Create flow SHOULD hydrate detail cache by ID

Tras crear un alimento, el sistema SHOULD hidratar el cache de detalle por ID para mejorar la navegación inmediata al detalle.

#### Scenario: Immediate navigation after create

- GIVEN un alimento creado exitosamente
- WHEN la app navega de forma inmediata al detalle del nuevo `foodId`
- THEN la vista usa cache por ID si está disponible
- AND evita espera innecesaria antes de mostrar contenido

### Requirement: Detail UX MUST avoid infinite loading regressions

La experiencia de detalle MUST converger a un estado terminal (`ready`, `error` o `not-found`) cuando la consulta por ID se resuelve, manteniendo feedback consistente para el usuario.

#### Scenario: Query settles to terminal state

- GIVEN una consulta por ID que termina (éxito, error o vacío)
- WHEN cambia el estado de la query a settled
- THEN la UI abandona loading y entra en un estado terminal válido

## Acceptance Criteria

1. Verificar que abrir detalle de un alimento recién creado nunca queda en loading infinito.
2. Verificar ramas de UI de detalle para loading/error/not-found/ready con datos controlados.
3. Verificar que detalle funciona para alimentos dentro y fuera del subset de búsqueda limitado.
4. Verificar que creación + navegación inmediata a detalle mantiene UX fluida por hidratación de cache por ID.

## Referenced Files

- `features/meals/hooks/use-food-detail-screen.ts`
- `features/meals/hooks/use-search-foods.ts`
- `features/meals/hooks/use-create-food.ts`
- `features/meals/api/foods-api.ts`
