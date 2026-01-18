---
name: architecture-refactor
description: Skill para refactorizar código existente siguiendo el patrón arquitectónico Feature-Based (Colocation) del proyecto null-fat-mobile. Usar cuando el usuario quiera reorganizar código que no sigue la estructura correcta, mover archivos a sus ubicaciones apropiadas, o asegurar que un feature existente cumpla con el patrón establecido. Aplica para archivos en features/, components/, hooks/, lib/, store/ y theme/.
---

# Architecture Refactor

Refactoriza código existente para que siga el patrón **Feature-Based (Colocation)** del proyecto.

## Estructura del Proyecto

```
null-fat-mobile/
├── app/                    # Expo Router - Solo routing, sin lógica
├── features/               # Módulos por característica
│   └── [feature-name]/     # Ejemplo: auth, meals, onboarding
│       ├── [ScreenName]/   # Carpeta PascalCase por pantalla
│       │   ├── [ScreenName].tsx
│       │   └── styles.ts
│       ├── api/            # Funciones de API del feature
│       ├── hooks/          # Hooks específicos del feature
│       ├── components/     # Componentes específicos del feature
│       ├── schemas.ts      # Esquemas Zod
│       └── types.ts        # Tipos TypeScript
├── components/             # Componentes UI genéricos reutilizables
├── hooks/                  # Hooks globales
├── lib/                    # Configuraciones y utilidades
├── store/                  # Estado global (Zustand)
└── theme/                  # Sistema de diseño
```

## Principio de Separación de Lógica

> [!IMPORTANT]
> **Las vistas (Screens/Components) deben ser puramente presentacionales.** Toda la lógica debe extraerse a custom hooks.

### ¿Qué mover a hooks?

| Mover a Hook                                      | Mantener en Vista              |
| ------------------------------------------------- | ------------------------------ |
| `useState`, `useEffect`, `useMemo`, `useCallback` | Renderizado JSX                |
| Llamadas a APIs (useQuery, useMutation)           | Estilos dinámicos con `colors` |
| Navegación con `useRouter`                        | Props de componentes           |
| Lógica de formularios (useForm)                   | Estructura de layout           |
| Handlers de eventos complejos                     | Handlers simples inline        |
| Transformación de datos                           | -                              |
| Validaciones                                      | -                              |

### Antes (❌ Lógica en la vista)

```typescript
// features/meals/AddFoodScreen/AddFoodScreen.tsx
export function AddFoodScreen() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const router = useRouter();

  const { data: foods, isLoading } = useQuery({
    queryKey: ["foods", searchQuery, selectedCategory],
    queryFn: () =>
      foodsApi.search({ query: searchQuery, category: selectedCategory }),
  });

  const handleSelectFood = (food: Food) => {
    router.push(`/food-detail?foodId=${food.id}`);
  };

  // ... más lógica ...
}
```

### Después (✅ Lógica en hook)

```typescript
// features/meals/hooks/use-add-food-screen.ts
export function useAddFoodScreen() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const router = useRouter();

  const { data: foods, isLoading } = useSearchFoods({
    query: searchQuery,
    category: selectedCategory,
  });

  const handleSelectFood = useCallback(
    (food: Food) => {
      router.push(`/food-detail?foodId=${food.id}`);
    },
    [router],
  );

  return {
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    foods: foods ?? [],
    isLoading,
    handleSelectFood,
  };
}

// features/meals/AddFoodScreen/AddFoodScreen.tsx
export function AddFoodScreen() {
  const colors = useAppTheme();
  const {
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    foods,
    isLoading,
    handleSelectFood,
  } = useAddFoodScreen();

  // Solo JSX de renderizado
}
```

## Proceso de Refactorización

### 1. Analizar Ubicación Actual

Identificar dónde está el código y dónde debería estar:

| Tipo de código                    | Ubicación correcta                                                  |
| --------------------------------- | ------------------------------------------------------------------- |
| Pantalla de un feature            | `features/[feature]/[ScreenName]/[ScreenName].tsx`                  |
| Estilos de pantalla               | `features/[feature]/[ScreenName]/styles.ts`                         |
| Hook específico del feature       | `features/[feature]/hooks/use-[nombre].ts`                          |
| Componente específico del feature | `features/[feature]/components/[ComponentName]/[ComponentName].tsx` |
| Llamadas API del feature          | `features/[feature]/api/[nombre]-api.ts`                            |
| Tipos del feature                 | `features/[feature]/types.ts`                                       |
| Esquemas Zod del feature          | `features/[feature]/schemas.ts`                                     |
| Componente UI reutilizable        | `components/ui/[ComponentName]/[ComponentName].tsx`                 |
| Hook global                       | `hooks/use-[nombre].ts`                                             |
| Utilidad global                   | `lib/[nombre].ts`                                                   |
| Store Zustand                     | `store/[nombre]-store.ts`                                           |

### 2. Patrón de Código por Tipo

#### Pantalla (Screen)

```typescript
// features/[feature]/[ScreenName]/[ScreenName].tsx
import { View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useAppTheme } from "@/hooks/use-app-theme";
import { use[ScreenName] } from "../hooks/use-[screen-name]";
import { styles } from "./styles";

export function [ScreenName]() {
  const colors = useAppTheme();
  const { /* hook values */ } = use[ScreenName]();

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background.main }]}>
      {/* contenido */}
    </SafeAreaView>
  );
}
```

#### Estilos

```typescript
// features/[feature]/[ScreenName]/styles.ts
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  // otros estilos
});
```

#### Hook del Feature

```typescript
// features/[feature]/hooks/use-[nombre].ts
import { useQuery, useMutation } from "@tanstack/react-query";
import { [nombre]Api } from "../api/[nombre]-api";
import type { [Type] } from "../types";

export function use[NombreCapitalizado](params: ParamsType) {
  return useQuery({
    queryKey: ["[feature]", "[accion]", params],
    queryFn: () => [nombre]Api.[metodo](params),
    staleTime: 5 * 60 * 1000,
  });
}
```

#### API

```typescript
// features/[feature]/api/[nombre]-api.ts
import { api } from "@/lib/api";
import type { [Types] } from "../types";

export const [nombre]Api = {
  getItem: async (id: string) => {
    return api.get<ItemType>(`/[endpoint]/${id}`);
  },

  createItem: async (data: CreateItemType) => {
    return api.post<ItemType>("/[endpoint]", data);
  },
};
```

#### Tipos

```typescript
// features/[feature]/types.ts
export interface [EntityName] {
  id: string;
  // propiedades
}

export interface [EntityName]Params {
  // parámetros de búsqueda/filtrado
}
```

#### Esquemas

```typescript
// features/[feature]/schemas.ts
import { z } from "zod";

export const [entityName]Schema = z.object({
  // definición del esquema
});

export type [EntityName]FormData = z.infer<typeof [entityName]Schema>;
```

### 3. Checklist de Refactorización

- [ ] Mover archivo(s) a ubicación correcta
- [ ] Actualizar imports con alias `@/`
- [ ] **Extraer TODA la lógica a hooks** (`hooks/use-[screen-name].ts`)
  - [ ] Estados (`useState`)
  - [ ] Efectos (`useEffect`)
  - [ ] Querys y mutations (React Query)
  - [ ] Handlers de eventos
  - [ ] Navegación (`useRouter`)
  - [ ] Lógica de formularios (`useForm`)
- [ ] Separar estilos en `styles.ts`
- [ ] Mover tipos a `types.ts`
- [ ] Mover esquemas a `schemas.ts`
- [ ] Mover llamadas API a `api/*-api.ts`
- [ ] Actualizar imports en archivos que dependan del código movido
- [ ] Verificar que no haya circular dependencies

### 4. Convenciones de Nombres

| Tipo             | Convención              | Ejemplo                         |
| ---------------- | ----------------------- | ------------------------------- |
| Carpeta Screen   | PascalCase              | `AddFoodScreen/`                |
| Archivo Screen   | PascalCase              | `AddFoodScreen.tsx`             |
| Hook             | kebab-case con `use-`   | `use-search-foods.ts`           |
| API              | kebab-case con `-api`   | `foods-api.ts`                  |
| Store            | kebab-case con `-store` | `auth-store.ts`                 |
| Tipos/Interfaces | PascalCase              | `FoodCategory`                  |
| Componente       | PascalCase              | `CategoryChip/CategoryChip.tsx` |

### 5. Imports con Alias

Usar siempre el alias `@/` para imports absolutos:

```typescript
// ✅ Correcto
import { api } from "@/lib/api";
import { useAppTheme } from "@/hooks/use-app-theme";
import type { Food } from "../types";

// ❌ Incorrecto
import { api } from "../../../lib/api";
```

Imports relativos solo para archivos dentro del mismo feature.
