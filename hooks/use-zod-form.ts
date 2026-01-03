import { zodResolver } from "@hookform/resolvers/zod";
import { FieldValues, useForm, UseFormProps } from "react-hook-form";
import type { ZodSchema } from "zod";

/**
 * Custom hook that wraps react-hook-form with Zod resolver
 * Provides type-safe form handling with Zod validation
 *
 * @example
 * const loginSchema = z.object({
 *   email: z.string().email(),
 *   password: z.string().min(8),
 * });
 *
 * type LoginFormData = z.infer<typeof loginSchema>;
 *
 * const { control, handleSubmit, formState: { errors } } = useZodForm<LoginFormData>({
 *   schema: loginSchema,
 *   defaultValues: { email: '', password: '' },
 * });
 */

type UseZodFormProps<TFieldValues extends FieldValues> = Omit<
  UseFormProps<TFieldValues>,
  "resolver"
> & {
  schema: ZodSchema;
};

export function useZodForm<TFieldValues extends FieldValues>({
  schema,
  ...formProps
}: UseZodFormProps<TFieldValues>) {
  return useForm<TFieldValues>({
    ...formProps,
    // @ts-expect-error - Zod v4 types are incompatible with @hookform/resolvers, but it works at runtime
    resolver: zodResolver(schema),
  });
}

// Re-export common react-hook-form utilities
export {
  Controller,
  FormProvider,
  useController,
  useFormContext,
} from "react-hook-form";
export type {
  Control,
  ControllerFieldState,
  ControllerRenderProps,
  FieldError,
  FieldErrors,
  UseFormReturn,
  UseFormStateReturn,
} from "react-hook-form";
