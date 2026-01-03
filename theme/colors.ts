// src/theme/colors.ts

// 1. Definimos la paleta base (Primitivas)
const palette = {
  // Brand Colors
  electricBlue: "#3B82F6", // Azul vibrante
  deepBlue: "#2563EB", // Azul más oscuro (para press/hover)
  burnOrange: "#F97316", // Naranja energía

  // Semantic
  success: "#10B981", // Esmeralda
  error: "#EF4444", // Rojo
  warning: "#F59E0B", // Ambar

  // Neutrals (Slate Scale)
  slate50: "#F8FAFC", // Casi blanco
  slate100: "#F1F5F9", // Gris muy claro
  slate200: "#E2E8F0", // Bordes light
  slate300: "#CBD5E1", // Iconos inactivos light
  slate400: "#94A3B8", // Texto secundario dark
  slate500: "#64748B", // Texto secundario light
  slate600: "#475569", // Iconos inactivos dark
  slate700: "#334155", // Bordes dark
  slate800: "#1E293B", // Superficies dark (Cards)
  slate900: "#0F172A", // Fondo dark principal
  white: "#FFFFFF",
};

// 2. Exportamos los temas semánticos
export const lightTheme = {
  background: {
    main: palette.slate50, // Fondo general
    card: palette.white, // Fondo de tarjetas/items
    modal: palette.white,
  },
  text: {
    primary: palette.slate900, // Títulos, datos importantes
    secondary: palette.slate500, // Subtítulos, fechas
    inverted: palette.white, // Texto sobre botones primarios
  },
  border: palette.slate200, // Líneas separadoras
  brand: {
    primary: palette.electricBlue,
    secondary: palette.burnOrange,
  },
  status: {
    success: palette.success,
    error: palette.error,
  },
  input: {
    background: palette.slate100,
    placeholder: palette.slate400,
  },
};

export const darkTheme = {
  background: {
    main: palette.slate900, // Fondo oscuro profundo
    card: palette.slate800, // Fondo de tarjetas (ligeramente más claro)
    modal: palette.slate800,
  },
  text: {
    primary: palette.slate50, // Blanco hueso
    secondary: palette.slate400, // Gris medio
    inverted: palette.white,
  },
  border: palette.slate700, // Líneas sutiles oscuras
  brand: {
    primary: palette.electricBlue, // El azul brilla bien en oscuro
    secondary: palette.burnOrange,
  },
  status: {
    success: palette.success,
    error: palette.error,
  },
  input: {
    background: palette.slate800,
    placeholder: palette.slate600,
  },
};
