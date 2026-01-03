import { useState } from "react";
import { Control, Controller, FieldError } from "react-hook-form";
import { TextInput, View } from "react-native";

import { Text } from "@/components/ui/Text";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { darkTheme, lightTheme } from "@/theme";

import { styles } from "./styles";
import type { InputProps } from "./types";

// Extended props for controlled input with react-hook-form
type FormInputProps = InputProps & {
  name: string;
  control: Control<any>;
  error?: FieldError;
};

export function FormInput({
  name,
  control,
  label,
  error,
  hint,
  style,
  ...rest
}: FormInputProps) {
  const [isFocused, setIsFocused] = useState(false);
  const colorScheme = useColorScheme() ?? "light";
  const colors = colorScheme === "light" ? lightTheme : darkTheme;

  const getBorderColor = () => {
    if (error) return colors.status.error;
    if (isFocused) return colors.brand.primary;
    return colors.border;
  };

  return (
    <View style={styles.container}>
      {label && (
        <Text variant="caption" style={styles.label}>
          {label}
        </Text>
      )}
      <Controller
        name={name}
        control={control}
        render={({ field: { onChange, onBlur, value } }) => (
          <TextInput
            style={[
              styles.input,
              {
                backgroundColor: colors.input.background,
                borderColor: getBorderColor(),
                color: colors.text.primary,
              },
              style,
            ]}
            placeholderTextColor={colors.input.placeholder}
            onChangeText={onChange}
            onBlur={() => {
              setIsFocused(false);
              onBlur();
            }}
            onFocus={() => setIsFocused(true)}
            value={value}
            {...rest}
          />
        )}
      />
      {error && (
        <Text
          variant="caption"
          style={[styles.error, { color: colors.status.error }]}
        >
          {error.message}
        </Text>
      )}
      {hint && !error && (
        <Text
          variant="caption"
          style={[styles.hint, { color: colors.text.secondary }]}
        >
          {hint}
        </Text>
      )}
    </View>
  );
}
