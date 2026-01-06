# Null Fat Mobile 🏋️

Una aplicación móvil de nutrición y fitness desarrollada con React Native y Expo, enfocada en ayudar a los usuarios a alcanzar sus objetivos de salud mediante un onboarding personalizado y planes nutricionales calculados.

## 📋 Características

- **Autenticación Completa**: Sistema de login y registro con almacenamiento seguro de sesiones
- **Onboarding Personalizado**: Flujo de configuración inicial que incluye:
  - Configuración de actividad física
  - Medidas biométricas
  - Definición de objetivos
  - Selección de plan nutricional
- **Gestión de Perfil**: Pantalla de perfil de usuario con capacidad de cerrar sesión
- **Cálculo Nutricional**: Sistema automatizado de cálculo de requerimientos nutricionales
- **Tema Dinámico**: Soporte para modo claro y oscuro
- **Validación de Formularios**: Integración de React Hook Form con Zod para validación robusta

## 🏗️ Arquitectura

El proyecto sigue una arquitectura **Feature-Based (Colocation)**, organizando el código por características:

```
null-fat-mobile/
├── app/                          # Expo Router - File-based routing
│   ├── (app)/                    # Rutas protegidas (requieren autenticación)
│   │   ├── (tabs)/              # Navegación principal con tabs
│   │   └── onboarding/          # Pantallas de onboarding
│   ├── sign-in.tsx              # Pantalla de inicio de sesión
│   ├── sign-up.tsx              # Pantalla de registro
│   └── _layout.tsx              # Layout raíz con providers
│
├── features/                     # Módulos por característica
│   ├── auth/                    # Autenticación
│   │   ├── LoginScreen/
│   │   ├── RegisterScreen/
│   │   ├── api/
│   │   ├── hooks/
│   │   ├── schemas.ts
│   │   └── types.ts
│   ├── onboarding/              # Onboarding
│   │   ├── ActivityScreen/
│   │   ├── BiometricsScreen/
│   │   ├── GoalScreen/
│   │   ├── PlanScreen/
│   │   └── ...
│   └── profile/                 # Perfil de usuario
│
├── components/                   # Componentes UI genéricos reutilizables
├── hooks/                        # Hooks personalizados globales
├── lib/                          # Configuraciones y utilidades
│   ├── api.ts                   # Cliente API
│   ├── query-client.ts          # Configuración React Query
│   ├── secure-storage.ts        # Almacenamiento seguro
│   ├── nutrition-calculator.ts  # Lógica de cálculo nutricional
│   └── validations.ts           # Validadores comunes
│
├── store/                        # Estado global (Zustand)
│   ├── auth-store.ts            # Estado de autenticación
│   └── onboarding-store.ts      # Estado de onboarding
│
└── theme/                        # Sistema de diseño
    ├── colors.ts                # Paleta de colores (light/dark)
    ├── typography.ts            # Tipografía
    ├── spacing.ts               # Espaciado y border radius
    └── navigationTheme.ts       # Tema para React Navigation
```

## 🛠️ Stack Tecnológico

### Core

- **React Native** 0.81.5
- **React** 19.1.0
- **Expo SDK** ~54.0
- **TypeScript** ~5.9.2

### Navegación y Routing

- **Expo Router** ~6.0 - File-based routing con typed routes
- **React Navigation** v7 - Navegación por tabs

### Gestión de Estado

- **Zustand** ^5.0.9 - Estado global
- **React Query** ^5.90 - Gestión de estado del servidor

### Formularios y Validación

- **React Hook Form** ^7.69 - Gestión de formularios
- **Zod** ^4.3 - Validación de esquemas
- **@hookform/resolvers** ^5.2 - Integración RHF + Zod

### Almacenamiento y Seguridad

- **expo-secure-store** ~15.0 - Almacenamiento seguro de sesiones

### UI y Animaciones

- **React Native Reanimated** ~4.1 - Animaciones performantes
- **React Native Gesture Handler** ~2.28 - Gestos nativos
- **Expo Image** ~3.0 - Optimización de imágenes
- **React Native Toast Message** ^2.3 - Notificaciones toast

### Otras Herramientas

- **Expo Haptics** ~15.0 - Retroalimentación háptica
- **ESLint** - Linting con configuración de Expo

## 🚀 Comenzar

### Prerrequisitos

- Node.js 18 o superior
- npm o yarn
- Expo CLI instalado globalmente (opcional)
- Para iOS: macOS con Xcode
- Para Android: Android Studio

### Instalación

1. **Clonar el repositorio** (si aplica):

   ```bash
   git clone <url-repositorio>
   cd null-fat-mobile
   ```

2. **Instalar dependencias**:

   ```bash
   npm install
   ```

3. **Configurar variables de entorno**:

   Crea un archivo `.env` en la raíz (ver `.env.example` si existe):

   ```
   API_URL=tu_url_api_aqui
   ```

4. **Iniciar el servidor de desarrollo**:
   ```bash
   npm start
   ```

### Comandos Disponibles

```bash
npm start          # Inicia el servidor de desarrollo Expo
npm run android    # Abre en emulador Android
npm run ios        # Abre en simulador iOS
npm run web        # Abre en navegador web
npm run lint       # Ejecuta el linter
```

## 📱 Flujo de Autenticación

La aplicación implementa un sistema de autenticación basado en guards de Expo Router:

1. **Usuario sin sesión**: Redirige automáticamente a `sign-in` o `sign-up`
2. **Usuario autenticado**: Accede a las rutas protegidas en `(app)/`
3. **Persistencia**: La sesión se almacena de forma segura con `expo-secure-store`
4. **Estado global**: Zustand maneja el estado de autenticación con hidratación persistente

### Ejemplo de Uso

```typescript
import { useAuthStore } from "@/store/auth-store";

function MyComponent() {
  const { session, signIn, signOut } = useAuthStore();

  // signIn('token-jwt-aqui') para iniciar sesión
  // signOut() para cerrar sesión
}
```

## 🎨 Sistema de Temas

El proyecto incluye un sistema de temas completo con soporte para modo claro/oscuro:

```typescript
import { lightTheme, darkTheme, spacing, typography } from "@/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";

function MyComponent() {
  const colorScheme = useColorScheme();
  const colors = colorScheme === "dark" ? darkTheme : lightTheme;

  return (
    <View
      style={{
        padding: spacing.md,
        backgroundColor: colors.background,
      }}
    >
      {/* ... */}
    </View>
  );
}
```

## 🔄 Gestión de Datos

La aplicación usa **React Query** para todas las operaciones de datos:

- **Configuración**: `lib/query-client.ts`
- **Cliente API**: `lib/api.ts`
- **Hooks personalizados**: Cada feature define sus propios hooks (ej: `features/auth/hooks/`)

## 📝 Validación de Formularios

Todos los formularios utilizan **React Hook Form + Zod**:

```typescript
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema } from "@/features/auth/schemas";

function LoginForm() {
  const { control, handleSubmit } = useForm({
    resolver: zodResolver(loginSchema),
  });

  // ...
}
```

## 🧪 Testing

_(Sección pendiente - agregar cuando se implementen tests)_

## 📦 Build de Producción

Para crear builds de producción:

```bash
# Android
expo build:android

# iOS
expo build:ios
```

Para más información sobre builds, consulta la [documentación de Expo EAS Build](https://docs.expo.dev/build/introduction/).

## 📚 Recursos Adicionales

- [Documentación de Expo](https://docs.expo.dev/)
- [Expo Router](https://docs.expo.dev/router/introduction/)
- [React Native](https://reactnative.dev/)
- [Zustand](https://zustand-demo.pmnd.rs/)
- [React Query](https://tanstack.com/query/latest)
- [React Hook Form](https://react-hook-form.com/)
- [Zod](https://zod.dev/)

## ✨ Características Experimentales

Este proyecto utiliza características experimentales de Expo:

- **Typed Routes**: Rutas tipadas automáticamente
- **React Compiler**: Optimizaciones experimentales del compilador de React
- **New Architecture**: Nueva arquitectura de React Native habilitada

---

Desarrollado con ❤️ usando Expo y React Native
