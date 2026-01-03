import { lightTheme } from "./colors";
import { borderRadius, spacing } from "./spacing";
import { typography } from "./typography";

// Exportamos los módulos individuales por si se necesitan sueltos
export { darkTheme, lightTheme } from "./colors";
export { NavigationDarkTheme, NavigationLightTheme } from "./navigationTheme";
export { borderRadius, spacing } from "./spacing";
export { typography } from "./typography";

// Objeto Theme principal (sin colores, ya que esos son dinámicos)
// Usamos esto para valores que NO cambian entre Dark/Light mode
export const theme = {
  spacing,
  borderRadius,
  typography,
};

// Tipado útil para TypeScript
export type Theme = typeof theme;
export type ThemeColors = typeof lightTheme;
