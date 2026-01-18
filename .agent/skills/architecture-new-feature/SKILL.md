---
name: architecture-new-feature
description: Skill para crear nuevos features y archivos siguiendo el patrón arquitectónico Feature-Based (Colocation) del proyecto null-fat-mobile. Usar cuando el usuario quiera crear un nuevo feature completo, agregar una nueva pantalla a un feature existente, crear nuevos hooks, componentes, APIs o cualquier archivo nuevo dentro de features/. También aplica para agregar componentes globales en components/, hooks en hooks/, utilidades en lib/, stores en store/ o temas en theme/.
---

# Architecture New Feature

Crea nuevos features y archivos siguiendo el patrón **Feature-Based (Colocation)** del proyecto.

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

### Qué debe ir en cada lugar

| Custom Hook (`hooks/use-*.ts`)                    | Vista (Screen/Component)       |
| ------------------------------------------------- | ------------------------------ |
| `useState`, `useEffect`, `useMemo`, `useCallback` | Renderizado JSX                |
| Llamadas a APIs (useQuery, useMutation)           | Estilos dinámicos con `colors` |
| Navegación con `useRouter`                        | Props de componentes           |
| Lógica de formularios (useForm)                   | Estructura de layout           |
| Handlers de eventos                               | -                              |
| Transformación de datos                           | -                              |
| Validaciones                                      | -                              |

### Patrón obligatorio para Screens

Cada Screen **DEBE** tener su hook correspondiente:

```
features/[feature]/
├── [ScreenName]/
│   ├── [ScreenName].tsx     # Solo renderizado
│   └── styles.ts
└── hooks/
    └── use-[screen-name].ts  # Toda la lógica
```

## Crear Feature Nuevo Completo

Al crear un feature nuevo, seguir esta estructura mínima:

```bash
features/[feature-name]/
├── [MainScreen]/
│   ├── [MainScreen].tsx
│   └── styles.ts
├── api/
│   └── [feature]-api.ts
├── hooks/
│   └── use-[main-hook].ts
├── types.ts
└── schemas.ts  # Si hay formularios
```

### Orden de Creación

1. **types.ts** - Definir interfaces primero
2. **api/[feature]-api.ts** - Funciones de API
3. **hooks/use-[nombre].ts** - Hooks que usan la API
4. **[ScreenName]/styles.ts** - Estilos
5. **[ScreenName]/[ScreenName].tsx** - Pantalla principal
6. **schemas.ts** - Si hay formularios

## Templates por Tipo de Archivo

### types.ts (Siempre crear primero)

```typescript
// features/[feature]/types.ts

export interface [Entity] {
  id: string;
  name: string;
  // propiedades de la entidad
}

export interface [Entity]ListParams {
  query?: string;
  page?: number;
  limit?: number;
}

export interface [Entity]Response {
  items: [Entity][];
  total: number;
  page: number;
  totalPages: number;
}
```

### api/[feature]-api.ts

```typescript
// features/[feature]/api/[feature]-api.ts
import { api } from "@/lib/api";
import type { [Entity], [Entity]ListParams, [Entity]Response } from "../types";

export const [feature]Api = {
  // Listar con paginación
  list: async (params: [Entity]ListParams) => {
    const queryParams = new URLSearchParams();
    if (params.query) queryParams.append("q", params.query);
    if (params.page) queryParams.append("page", params.page.toString());
    if (params.limit) queryParams.append("limit", params.limit.toString());

    const queryString = queryParams.toString();
    const url = `/[endpoint]${queryString ? `?${queryString}` : ""}`;

    return api.get<[Entity]Response>(url);
  },

  // Obtener por ID
  getById: async (id: string) => {
    return api.get<[Entity]>(`/[endpoint]/${id}`);
  },

  // Crear
  create: async (data: Omit<[Entity], "id">) => {
    return api.post<[Entity]>("/[endpoint]", data);
  },

  // Actualizar
  update: async (id: string, data: Partial<[Entity]>) => {
    return api.patch<[Entity]>(`/[endpoint]/${id}`, data);
  },

  // Eliminar
  delete: async (id: string) => {
    return api.delete(`/[endpoint]/${id}`);
  },
};
```

### hooks/use-[nombre].ts

```typescript
// features/[feature]/hooks/use-[nombre].ts
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { [feature]Api } from "../api/[feature]-api";
import type { [Entity], [Entity]ListParams } from "../types";

const QUERY_KEY = "[feature]";

// Hook para listar
export function use[Feature]List(params: [Entity]ListParams) {
  return useQuery({
    queryKey: [QUERY_KEY, "list", params],
    queryFn: () => [feature]Api.list(params),
    staleTime: 5 * 60 * 1000, // 5 minutos
  });
}

// Hook para obtener por ID
export function use[Feature]ById(id: string, enabled = true) {
  return useQuery({
    queryKey: [QUERY_KEY, id],
    queryFn: () => [feature]Api.getById(id),
    enabled,
  });
}

// Hook para crear
export function useCreate[Feature]() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: Omit<[Entity], "id">) => [feature]Api.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEY] });
    },
  });
}

// Hook para actualizar
export function useUpdate[Feature]() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<[Entity]> }) =>
      [feature]Api.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEY] });
    },
  });
}

// Hook para eliminar
export function useDelete[Feature]() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => [feature]Api.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEY] });
    },
  });
}
```

### hooks/use-[screen-name].ts (Hook de pantalla)

```typescript
// features/[feature]/hooks/use-[screen-name].ts
import { useState, useCallback } from "react";
import { useRouter } from "expo-router";
import { use[Feature]List, useCreate[Feature] } from "./use-[feature]";

export function use[ScreenName]() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");

  const { data, isLoading, isFetching } = use[Feature]List({
    query: searchQuery,
  });

  const createMutation = useCreate[Feature]();

  const handleCreate = useCallback(async (data: CreateType) => {
    await createMutation.mutateAsync(data);
    router.back();
  }, [createMutation, router]);

  return {
    searchQuery,
    setSearchQuery,
    items: data?.items ?? [],
    isLoading,
    isFetching,
    handleCreate,
    isCreating: createMutation.isPending,
  };
}
```

### [ScreenName]/styles.ts

```typescript
// features/[feature]/[ScreenName]/styles.ts
import { StyleSheet } from "react-native";
import { spacing } from "@/theme";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: spacing.md,
  },
  header: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  listContent: {
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.xl,
  },
  centerContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  emptyText: {
    textAlign: "center",
    marginTop: spacing.md,
  },
});
```

### [ScreenName]/[ScreenName].tsx

```typescript
// features/[feature]/[ScreenName]/[ScreenName].tsx
import { ActivityIndicator, FlatList, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { Text } from "@/components/ui";
import { useAppTheme } from "@/hooks/use-app-theme";

import { use[ScreenName] } from "../hooks/use-[screen-name]";
import { styles } from "./styles";

export function [ScreenName]() {
  const colors = useAppTheme();
  const {
    items,
    isLoading,
    searchQuery,
    setSearchQuery,
  } = use[ScreenName]();

  if (isLoading) {
    return (
      <SafeAreaView
        style={[styles.container, { backgroundColor: colors.background.main }]}
      >
        <View style={styles.centerContainer}>
          <ActivityIndicator size="large" color={colors.brand.primary} />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.background.main }]}
      edges={["top"]}
    >
      <View style={styles.header}>
        <Text variant="title" style={{ color: colors.text.primary }}>
          [Título de la Pantalla]
        </Text>
      </View>

      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View>{/* Renderizar item */}</View>
        )}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.centerContainer}>
            <Text style={[styles.emptyText, { color: colors.text.secondary }]}>
              No hay elementos
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}
```

### schemas.ts (Para formularios)

```typescript
// features/[feature]/schemas.ts
import { z } from "zod";

export const create[Entity]Schema = z.object({
  name: z.string().min(1, "El nombre es requerido"),
  description: z.string().optional(),
  // otros campos
});

export type Create[Entity]FormData = z.infer<typeof create[Entity]Schema>;

export const update[Entity]Schema = create[Entity]Schema.partial();

export type Update[Entity]FormData = z.infer<typeof update[Entity]Schema>;
```

### components/[ComponentName]/[ComponentName].tsx

```typescript
// features/[feature]/components/[ComponentName]/[ComponentName].tsx
import { Pressable, View } from "react-native";
import { Text } from "@/components/ui";
import { useAppTheme } from "@/hooks/use-app-theme";
import type { [Entity] } from "../../types";
import { styles } from "./styles";

interface [ComponentName]Props {
  item: [Entity];
  onPress?: (item: [Entity]) => void;
}

export function [ComponentName]({ item, onPress }: [ComponentName]Props) {
  const colors = useAppTheme();

  return (
    <Pressable
      onPress={() => onPress?.(item)}
      style={({ pressed }) => [
        styles.container,
        {
          backgroundColor: colors.background.card,
          opacity: pressed ? 0.7 : 1,
        },
      ]}
    >
      <Text style={{ color: colors.text.primary }}>{item.name}</Text>
    </Pressable>
  );
}
```

## Agregar Ruta en Expo Router

Después de crear el feature, agregar la ruta en `app/`:

```typescript
// app/(app)/[feature]/[screen-name].tsx
import { [ScreenName] } from "@/features/[feature]/[ScreenName]/[ScreenName]";

export default function [ScreenName]Route() {
  return <[ScreenName] />;
}
```

## Convenciones de Nombres

| Tipo           | Convención            | Ejemplo                 |
| -------------- | --------------------- | ----------------------- |
| Feature        | kebab-case            | `meal-plans`            |
| Carpeta Screen | PascalCase            | `MealDetailScreen/`     |
| Archivo Screen | PascalCase            | `MealDetailScreen.tsx`  |
| Hook           | kebab-case con `use-` | `use-meal-plans.ts`     |
| API            | kebab-case con `-api` | `meal-plans-api.ts`     |
| Componente     | PascalCase            | `MealCard/MealCard.tsx` |
| Query Key      | kebab-case            | `"meal-plans"`          |

## Checklist para Nuevo Feature

- [ ] Crear carpeta `features/[feature-name]/`
- [ ] Crear `types.ts` con interfaces
- [ ] Crear `api/[feature]-api.ts` con funciones de API
- [ ] Crear `hooks/use-[nombre].ts` con React Query hooks
- [ ] **Crear `hooks/use-[screen-name].ts` con TODA la lógica de la pantalla**
  - [ ] Estados y efectos
  - [ ] Llamadas a queries/mutations
  - [ ] Handlers de eventos
  - [ ] Navegación
- [ ] Crear `[ScreenName]/styles.ts` con estilos
- [ ] Crear `[ScreenName]/[ScreenName].tsx` (solo JSX presentacional)
- [ ] Crear `schemas.ts` si hay formularios
- [ ] Crear componentes en `components/` si es necesario
- [ ] Agregar ruta en `app/(app)/`
- [ ] Verificar imports con alias `@/`
