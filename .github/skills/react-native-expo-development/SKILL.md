---
name: react-native-expo-development
description: Toolkit for developing React Native applications with Expo, including file-based routing, state management, API integration, and UI components.
---

# React Native Expo Development Skill

This skill enables comprehensive development of mobile applications using React Native with Expo SDK 54, following modern architecture patterns for scalable apps.

## When to Use This Skill

Use this skill when you need to:

- Create new screens and components with TypeScript
- Implement file-based navigation with Expo Router
- Manage application state with Zustand stores
- Integrate REST APIs with React Query
- Build forms with react-hook-form and Zod validation
- Style applications with custom theme systems
- Follow feature-based code organization patterns

## Prerequisites

- Node.js and npm/yarn installed
- Expo CLI installed globally
- Basic knowledge of React and TypeScript
- iOS Simulator or Android emulator for testing
- Understanding of mobile development concepts

## Core Capabilities

### 1. Component Development
- TypeScript-based React components
- Custom UI components with consistent props
- Screen components with proper navigation integration
- Form components with validation

### 2. Navigation Management
- File-based routing with Expo Router
- Protected routes with authentication guards
- Stack and tab navigation patterns
- Route parameters and deep linking

### 3. State Management
- Client state with Zustand (persisted with secure storage)
- Server state with React Query
- Optimistic updates and caching strategies
- Authentication state handling

### 4. API Integration
- Centralized API client with automatic auth headers
- Error handling and retry logic
- Request/response interceptors
- Type-safe API calls

## Usage Examples

### Example 1: Creating a New Screen

```typescript
// app/dashboard/index.tsx
import { useAppTheme } from '@/hooks/use-app-theme';

export default function DashboardScreen() {
  const colors = useAppTheme();

  return (
    <View style={[styles.container, { backgroundColor: colors.background.main }]}>
      <Text style={{ color: colors.text.primary }}>Dashboard</Text>
    </View>
  );
}
```

### Example 2: State Management with Zustand

```typescript
// store/auth-store.ts
export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      session: null,
      signIn: (token: string) => set({ session: token }),
      signOut: () => set({ session: null }),
    }),
    {
      name: 'auth-storage',
      storage: createJSONStorage(() => secureStorage),
    }
  )
);
```

### Example 3: API Integration with React Query

```typescript
// features/user/hooks/use-user.ts
export function useUser() {
  return useQuery({
    queryKey: ['user'],
    queryFn: () => userApi.getProfile(),
  });
}
```

## Guidelines

1. Follow feature-based colocation - keep related code together
2. Use TypeScript strictly - no `any` types
3. Implement proper error boundaries and loading states
4. Test components and hooks thoroughly
5. Follow consistent naming conventions
6. Use absolute imports with `@/` alias
7. Validate forms with Zod schemas
8. Persist sensitive data securely

## Common Patterns

### Pattern: Feature Structure

```
features/auth/
  ├── LoginScreen/
  │   ├── LoginScreen.tsx
  │   └── styles.ts
  ├── api/
  │   └── auth-api.ts
  ├── hooks/
  │   ├── use-login.ts
  │   └── use-register.ts
  ├── schemas.ts
  └── types.ts
```

### Pattern: Custom Hook

```typescript
export function useLoginScreen() {
  const { mutate: login, isPending } = useLogin();
  const { control, handleSubmit, formState: { errors } } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  return {
    control,
    errors,
    isPending,
    onSubmit: handleSubmit((data) => login(data)),
  };
}
```

### Pattern: API Client

```typescript
// lib/api.ts
export const api = {
  get: <T>(url: string) => axios.get<T>(url).then(res => res.data),
  post: <T>(url: string, data: any) => axios.post<T>(url, data).then(res => res.data),
  // Auto-adds auth headers
};
```

## Limitations

- Requires Expo development environment
- Limited to React Native supported features
- May need native modules for advanced functionality
- Performance considerations for complex apps
- Platform-specific code may be needed
- Bundle size management for large apps

## References

- See [example-component.tsx](./example-component.tsx) for component implementation examples