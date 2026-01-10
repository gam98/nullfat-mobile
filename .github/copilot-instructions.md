# Copilot Instructions - Null Fat Mobile

## Project Overview
This is a nutrition and fitness tracking mobile app built with **React Native (0.81.5) + Expo SDK 54**, using **Expo Router 6** for file-based navigation with typed routes. The app is Spanish-language by default.

## Architecture

### Feature-Based Colocation Pattern
Code is organized by feature in `features/` directory. Each feature contains ALL related code:
```
features/auth/
  ├── LoginScreen/           # Screen component + styles
  ├── api/                   # Feature-specific API calls
  ├── hooks/                 # Feature-specific hooks
  ├── schemas.ts             # Zod validation schemas
  └── types.ts               # TypeScript types
```
**DO NOT** create separate `screens/`, `services/`, or `utils/` directories. Keep feature code colocated.

### Routing with Expo Router
- File-based routing in `app/` directory
- Protected routes use `<Stack.Protected guard={condition}>` (see [app/_layout.tsx](app/_layout.tsx))
- Route guards are in root layout checking `useAuthStore` session
- Navigation: Use `router.push("/path")` from `expo-router`
- Typed routes enabled via `experiments.typedRoutes: true` in [app.json](app.json)

### State Management Layers
**Zustand** for client state (auth session, onboarding flow):
```typescript
// Always persist with secure storage for sensitive data
export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      session: null,
      signIn: (token) => set({ session: token }),
    }),
    {
      name: "auth-storage",
      storage: createJSONStorage(() => secureStorage), // Uses expo-secure-store
    }
  )
);
```

**React Query** for server state (use `@tanstack/react-query` ^5.90):
```typescript
// features/{feature}/hooks/use-{action}.ts
export function useLogin() {
  const { signIn } = useAuthStore();
  return useMutation({
    mutationFn: (data: LoginFormData) => authApi.login(data),
    onSuccess: (response) => signIn(response.token),
  });
}
```

### Form Handling Pattern
**ALWAYS** use `useZodForm` hook (wrapper around react-hook-form + Zod):
```typescript
// 1. Define schema in features/{feature}/schemas.ts
export const loginSchema = z.object({
  email: z.email("Ingresa un email válido"),
  password: z.string().min(1, "Este campo es requerido"),
});
export type LoginFormData = z.infer<typeof loginSchema>;

// 2. Create screen-specific hook
export function useLoginScreen() {
  const { mutate: login, isPending } = useLogin();
  const { control, handleSubmit, formState: { errors } } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });
  return { control, errors, isPending, onSubmit: handleSubmit((data) => login(data)) };
}

// 3. Use FormInput component with control prop
<FormInput name="email" control={control} label="Email" error={errors.email} />
```

### API Layer
Centralized API client in [lib/api.ts](lib/api.ts):
- Auto-adds `Bearer {token}` from `useAuthStore.getState().session`
- Use `skipAuth: true` for login/register endpoints
- Base URL from `env.API_BASE_URL` (see [lib/env.ts](lib/env.ts))
- Custom `ApiError` class with `status`, `code`, and `data` properties

Feature-specific API modules in `features/{feature}/api/{feature}-api.ts`:
```typescript
export const authApi = {
  login: (data: LoginFormData) => 
    api.post<LoginResponse>("/auth/login", data, { skipAuth: true }),
};
```

### Theme System
Custom theme system (NOT using a UI library):
- Colors defined in [theme/colors.ts](theme/colors.ts) with `lightTheme` and `darkTheme` objects
- Access via `useAppTheme()` hook which returns current theme colors
- Typography and spacing in `theme/` directory
- React Navigation theme: [theme/navigationTheme.ts](theme/navigationTheme.ts)

**Component styling pattern:**
```tsx
export function MyScreen() {
  const colors = useAppTheme();
  return (
    <View style={[styles.container, { backgroundColor: colors.background.main }]}>
      <Text style={{ color: colors.text.primary }}>Hello</Text>
    </View>
  );
}
```

### UI Components
Custom components in `components/ui/`:
- Organized by component: `Button/`, `Input/`, `Text/`
- Each has `types.ts`, component file, and `styles.ts`
- Props extend base React Native props:
  ```typescript
  export type ButtonProps = TouchableOpacityProps & {
    title: string;
    variant?: "primary" | "secondary" | "outline" | "ghost";
    size?: "sm" | "md" | "lg";
    loading?: boolean;
  };
  ```
- Exported via barrel file: `components/ui/index.ts`

## Business Logic

### Nutrition Calculator
Complex domain logic in [lib/nutrition-calculator.ts](lib/nutrition-calculator.ts):
- Uses **Mifflin-St Jeor equation** for BMR calculation
- TDEE calculated with activity level multipliers
- Goal-based caloric adjustments: -500 for loss, 0 for maintain, +300 for gain
- Macro split: 2g protein/kg, 25% fats, remainder carbs

### Onboarding Flow
Multi-step wizard using Zustand store ([store/onboarding-store.ts](store/onboarding-store.ts)):
1. Biometrics (sex, age, height, weight)
2. Activity level
3. Goal (lose/maintain/gain + target weight/date)
4. Macro plan (calculated and saved)

Navigation between steps: `nextStep()`, `prevStep()`, `goToStep(step)`

## Development Commands
```bash
npm start          # Start Expo dev server
npm run android    # Run on Android
npm run ios        # Run on iOS
npm run lint       # ESLint
```

## Key Conventions

### TypeScript
- Strict types, no `any`
- Export type definitions alongside component/function
- Use `z.infer<typeof schema>` for form types
- Note: Zod v4 types have known incompatibility with `@hookform/resolvers` - suppress with `@ts-expect-error` in `useZodForm`

### File Naming
- Screens: PascalCase folders (e.g., `LoginScreen/LoginScreen.tsx`)
- Hooks: `use-kebab-case.ts`
- Components: PascalCase (e.g., `Button.tsx`)
- Utils/libs: kebab-case (e.g., `nutrition-calculator.ts`)

### Spanish Localization
- User-facing strings in Spanish
- Validation messages defined in schemas (see [features/auth/schemas.ts](features/auth/schemas.ts))
- Variable/function names in English

### Import Aliases
Use `@/` alias for absolute imports (configured in [tsconfig.json](tsconfig.json)):
```typescript
import { useAppTheme } from "@/hooks/use-app-theme";
import { authApi } from "@/features/auth/api/auth-api";
```

## External Dependencies
- Backend API expected at `EXPO_PUBLIC_API_BASE_URL` env variable
- See [docs/backend-implementation.md](docs/backend-implementation.md) for backend entity specifications
- Uses `expo-secure-store` for sensitive data (tokens)
- Toast notifications via `react-native-toast-message` (config in [lib/toast.tsx](lib/toast.tsx))

## Important Notes
- **New Arch Enabled**: `newArchEnabled: true` in [app.json](app.json)
- **React Compiler**: Experimental React Compiler enabled
- **Typed Routes**: Type-safe navigation with Expo Router
- When adding new features, follow the established colocation pattern
- Always validate forms with Zod schemas
- Use React Query for all server state
- Access auth state via Zustand, not React Context
