---
name: generic-component-detection
description: Skill para detectar cuándo un componente debe ser genérico (reutilizable) o específico de un feature. Usar cuando el usuario quiera crear un nuevo componente y haya duda sobre si debe ir en components/ui/ (genérico) o en features/[feature]/components/ (específico). También aplica para refactorizar componentes existentes que deberían promoverse a genéricos.
---

# Generic Component Detection

Detecta y ubica componentes correctamente entre genéricos (`components/ui/`) y específicos de feature (`features/[feature]/components/`).

## Regla de Decisión

```
¿El componente se usa o podría usarse en MÁS DE UN feature?
├── SÍ → components/ui/[ComponentName]/
└── NO → features/[feature]/components/[ComponentName]/
```

## Criterios para Componente Genérico

Un componente es **genérico** si cumple al menos UNO:

| Criterio                        | Ejemplos                               |
| ------------------------------- | -------------------------------------- |
| **UI primitivo**                | Button, Input, Text, Icon, Card, Modal |
| **Patrón de diseño común**      | SearchBar, EmptyState, LoadingSpinner  |
| **Usado por 2+ features**       | FAB, SelectableCard, TabBar            |
| **Sin lógica de negocio**       | Solo recibe props y renderiza          |
| **Parte del sistema de diseño** | Sigue theme, colores, tipografía       |

## Criterios para Componente Específico

Un componente es **específico del feature** si cumple:

| Criterio                              | Ejemplos                          |
| ------------------------------------- | --------------------------------- |
| **Datos de entidad específica**       | FoodItem, MealCard, UserProfile   |
| **Lógica de negocio incluida**        | Usa tipos del feature, llama APIs |
| **Solo tiene sentido en un contexto** | AddMealHeader, FoodSearchResult   |
| **Depende de types.ts del feature**   | Usa interfaces del feature        |

## Estructura de Directorios

```
null-fat-mobile/
├── components/ui/           # ← GENÉRICOS REUTILIZABLES
│   ├── Button/
│   ├── Input/
│   ├── Text/
│   ├── FAB/                 # Floating Action Button
│   ├── SelectableCard/
│   └── SearchBar/           # Si es genérico
│
└── features/[feature]/
    └── components/          # ← ESPECÍFICOS DEL FEATURE
        ├── FoodItem/
        ├── MealCard/
        └── CategoryChip/
```

## Patrón de Componente Genérico

```typescript
// components/ui/[ComponentName]/[ComponentName].tsx
import { Pressable, View, type ViewStyle } from "react-native";
import { Text } from "@/components/ui";
import { useAppTheme } from "@/hooks/use-app-theme";
import { styles } from "./styles";

interface [ComponentName]Props {
  // Props genéricas, sin tipos de negocio
  title: string;
  subtitle?: string;
  onPress?: () => void;
  style?: ViewStyle;
  disabled?: boolean;
}

export function [ComponentName]({
  title,
  subtitle,
  onPress,
  style,
  disabled = false,
}: [ComponentName]Props) {
  const colors = useAppTheme();

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.container,
        { backgroundColor: colors.background.card },
        disabled && styles.disabled,
        pressed && styles.pressed,
        style,
      ]}
    >
      <Text style={{ color: colors.text.primary }}>{title}</Text>
      {subtitle && (
        <Text style={{ color: colors.text.secondary }}>{subtitle}</Text>
      )}
    </Pressable>
  );
}
```

## Patrón de Componente Específico

```typescript
// features/[feature]/components/[ComponentName]/[ComponentName].tsx
import { Pressable, View } from "react-native";
import { Text } from "@/components/ui";
import { useAppTheme } from "@/hooks/use-app-theme";
import type { [Entity] } from "../../types"; // ← Tipo del feature
import { styles } from "./styles";

interface [ComponentName]Props {
  item: [Entity];  // ← Depende de entidad del feature
  onPress?: (item: [Entity]) => void;
}

export function [ComponentName]({ item, onPress }: [ComponentName]Props) {
  const colors = useAppTheme();

  return (
    <Pressable onPress={() => onPress?.(item)}>
      <Text style={{ color: colors.text.primary }}>{item.name}</Text>
      {/* Renderiza propiedades específicas */}
    </Pressable>
  );
}
```

## Checklist de Decisión

Antes de crear un componente, responder:

1. **¿Usa tipos del feature?** (types.ts)
   - SÍ → Específico del feature
   - NO → Posiblemente genérico

2. **¿Podría usarse en otro feature sin modificar?**
   - SÍ → Genérico
   - NO → Específico del feature

3. **¿Renderiza una entidad completa?** (Food, Meal, User, etc.)
   - SÍ → Específico del feature
   - NO → Posiblemente genérico

4. **¿Es parte del sistema de diseño?**
   - SÍ → Genérico en `components/ui/`
   - NO → Evaluar otros criterios

## Promover Componente a Genérico

Si un componente específico comienza a usarse en múltiples features:

1. **Mover** de `features/[feature]/components/` a `components/ui/`
2. **Extraer props genéricas** - remover tipos específicos
3. **Actualizar imports** en todos los archivos que lo usan
4. **Exportar** desde `components/ui/index.ts`

### Antes (Específico)

```typescript
// features/meals/components/FoodSearchBar/FoodSearchBar.tsx
interface FoodSearchBarProps {
  query: string;
  onQueryChange: (query: string) => void;
  foods: Food[]; // ← Tipo específico
}
```

### Después (Genérico)

```typescript
// components/ui/SearchBar/SearchBar.tsx
interface SearchBarProps {
  value: string;
  onValueChange: (value: string) => void;
  placeholder?: string; // ← Props genéricas
}
```

## Exportar Componentes Genéricos

Agregar al barrel export:

```typescript
// components/ui/index.ts
export * from "./Button/Button";
export * from "./Input/Input";
export * from "./Text/Text";
export * from "./[ComponentName]/[ComponentName]"; // ← Agregar
```

## Tabla de Decisión Rápida

| Componente                | ¿Genérico? | Ubicación                      |
| ------------------------- | ---------- | ------------------------------ |
| Button, Input, Text       | ✅         | `components/ui/`               |
| Modal, Card, Badge        | ✅         | `components/ui/`               |
| SearchBar (sin lógica)    | ✅         | `components/ui/`               |
| EmptyState, LoadingView   | ✅         | `components/ui/`               |
| FoodItem, MealCard        | ❌         | `features/meals/components/`   |
| CategoryChip (para foods) | ❌         | `features/meals/components/`   |
| UserAvatar (con lógica)   | ❌         | `features/profile/components/` |
| FAB (navigation)          | ✅         | `components/ui/`               |
